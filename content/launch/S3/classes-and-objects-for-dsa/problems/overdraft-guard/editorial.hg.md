## Samasya

**Nashik ka ek cooperative bank `n` accounts kholta hai, sab ka balance 0. Phir order me `q` operations aate hain: `dep i x` account i me x jodta hai, aur `wd i x` account i se x nikaalta hai, par sirf tab jab account me kam se kam x ho. Isse bada withdrawal reject hota hai aur balance waisa hi rehta hai. Har aakhri balance aur reject hue withdrawals ki ginti print karo.**

```
Input:
3 7
dep 1 1000
wd 1 400
wd 2 10
dep 3 250
wd 3 250
wd 1 601
wd 1 599

Output:
1 0 0
2
```

Account 1 ko 1000 milte hain aur wo 400 deta hai, to uske paas 600 hain. Account 2 khaali hai, to uska 10 ka withdrawal reject hota hai. Account 3 ko 250 milte hain aur wo theek 250 deta hai, jo allowed hai. Phir account 1 601 maangta hai, jo uske paas se 1 zyada hai, to wo reject hota hai. 599 ka withdrawal ho jaata hai aur 1 bachta hai.

## Samasya samjho

Pehle dheere padho aur sawaal poochho.

> **Note:** Interview me wo rule dhoondho jo hamesha sach rehna chahiye. Yahan wo hai "balance kabhi negative nahi". Phir poochho ki wo rule kahan check hota hai.

Statement ko tod kar dekho:

- **Har account ka ek balance hai.** Account 1 ke operations account 2 ko kabhi nahi chhoote.
- **Deposit hamesha hota hai.**
- **Withdrawal tabhi hota hai jab x ≤ balance.** "Balance se bada" reject hota hai. Barabar theek hai aur 0 chhodta hai.
- **Do tarah ka output:** saare n balances ek line me, phir reject hue withdrawals ki ginti.

Hal ka dhaancha:

```
operations in order -> final balances, number of rejected withdrawals
```

### Input ke sawaal

- Kitne accounts? **1 se 10^5.** Kitne operations? **1 se 4 · 10^4.**
- Ek amount kitna bada? **1 se 10^9.**
- Kya x 0 ho sakta hai? **Nahi.**

### Output ke sawaal

- Balance kitna bada ho sakta hai? Saare 4 · 10^4 operations ek hi account me 10^9 ke deposits ho sakte hain: **4 · 10^13**. Ye sirf 3 deposits ke baad hi 32-bit seema 2147483647 paar kar jaata hai. To 64-bit lo.
- Kya balance negative ho sakta hai? **Kabhi nahi.** Guard ka poora matlab yahi hai.

## Hal tak pahuncho

Chalo kuch operations haath se karte hain.

**Example 1:** upar wala sample → balances 1 0 0, rejected 2.

**Kyun ye example?** Isme ek khaali account se withdrawal hai, ek jo 1 zyada bada hai, aur ek jo poora balance le leta hai. Rule ke yahi 3 cases hain.

**Example 2:** 1 account: `dep 1 5`, `wd 1 5`, `wd 1 1` → balance 0, rejected 1.

**Kyun ye example?** Theek balance jitna nikaalna chalna chahiye. Uske baad account khaali hai, to 1 bhi zyada hai.

**Example 3:** 1 account: 10^9 ke 3 deposits, phir `wd 1 1000000000` → balance 2000000000, rejected 0.

**Kyun ye example?** Balance 3000000000 hota hai, jo `int` me nahi aata. 32 bit me ye −1294967296 ban jaata hai, aur phir withdrawal galti se reject ho jaata hai.

Observations:

- Ek account ek chhota sa object hai: ek number aur us par 2 actions.
- "Kabhi negative nahi" wala rule account ka apna hai, main loop ka nahi.
- Reject hue withdrawals ki ginti poore bank ki baat hai, to use main loop rakhta hai.

### Brute force

Balance rakho hi mat. Har account ke accept hue operations ki list rakho. Har withdrawal par balance jaanne ke liye poori list jodo, phir faisla karo.

```
on dep i x:  history[i].append(+x)
on wd i x:   b = sum(history[i])
             if x > b: rejected = rejected + 1
             else: history[i].append(-x)
```

Ye sahi hai, par ek account me 4 · 10^4 tak entries ho sakti hain, aur har withdrawal unhe dobara jodta hai. Ye lagbhag 10^9 kadam tak hai. Aur ye wo memory bhi rakhta hai jiski hume kabhi zaroorat nahi.

### Optimal

Balance khud rakho, aur use sirf account ko badalne do. Ye **encapsulation** hai: field `balance` private hai, aur class sirf 3 methods deti hai.

```
class Account:
    private balance = 0
    deposit(x):   balance = balance + x
    withdraw(x):  if x > balance: return false
                  balance = balance - x
                  return true
    getBalance(): return balance
```

`withdraw` batata hai ki paisa diya gaya ya nahi. Jab wo false lautaata hai to main loop ek reject ginta hai. Kyunki class ke bahar kuch bhi `balance = balance - x` nahi likh sakta, check chhodne ka koi raasta nahi. "Kabhi negative nahi" ka rule theek ek jagah check hota hai, to wo har operation ke baad sach rehta hai. Har operation O(1) hai.

Ab lalchane wala galat raasta. "Kya kaafi paisa hai?" wala check kuch logon ko `x >= balance` lagta hai, "x balance tak pahunch gaya". **Lekin ye galat jawab deta hai!** `>=` ke saath 250 wale account se 250 ka withdrawal reject ho jaata hai, aur sample me account 3 250 par khatam hota aur ginti 3 hoti. Statement sirf balance se **bada** withdrawal reject karta hai, to refuse test `x > balance` hai.

> **Note:** Boundary ko shabd-shabd padho. "Se bada" `>` hai, "kam se kam" `>=` hai. Code par bharosa karne se pehle barabar wala case haath se jaancho.

Doosra galat raasta type hai. Har amount `int` me aata hai, to `int balance` theek lagta hai. Par 10^9 ke 3 deposits hi use wrap kar dete hain. C++ me `long long` aur Java me `long` lo. JavaScript yahan seedhe numbers ke saath safe hai, kyunki 4 · 10^13 2^53 se neeche hai.

> **Note:** C++ me `Account& a = accounts[i];` likho. `&` ke bina `a` account ki copy hai, `a.deposit(x)` sirf copy badalta hai, aur vector ka asli balance hilta hi nahi. Java me `Account a = accounts[i];` reference copy karta hai, to `a` asli object hai.

## Code likho

Pehle sanity checks:

- Kya `balance` private hai, aur badlaav sirf `deposit` aur `withdraw` se?
- Kya refuse test `x > balance` hai?
- Kya balance 64-bit hai?
- Kya reject hua withdrawal ek baar gina jaata hai aur balance waisa hi rehta hai?
- Kya balances ek line me, space se alag, phir ginti print hoti hai?

[[code-tabs]]

C++ ek `class` use karta hai jiska `balance` `public:` se pehle hai, to wo private hai. Java use `private long balance` likhta hai. Python me sach me private fields nahi hote; `_balance` ka underscore ek vaada hai ki ise mat chhoona. JavaScript me asli private fields hain: `#balance`. C me access control bilkul nahi, to rule 2 functions me rehta hai aur main loop sirf unhe bulata hai.

## Jaancho aur seekho

Chalo code ko 2 accounts aur 6 operations par chalate hain. Dekho account 1 apna poora balance deta hai, aur 2 withdrawals reject hote hain.

[[visual:overdraft-dry-run]]

**Time complexity (samay):** har operation O(1), kul O(n + q), n balances print karna mila kar. Brute force O(q²) tak tha.

**Space complexity:** O(n): har account ka ek chhota object.

Dilchasp observations:

- **Encapsulation safety ka rule hai, sajawat nahi.** Guard isliye chalta hai kyunki koi uske aas-paas se nahi nikal sakta.
- **Ek method jawab bhi de sakta hai aur kaam bhi kar sakta hai.** `withdraw` balance badalta hai aur caller ko batata hai ki badla ya nahi.
- **Barabar wala case hi boundary hai.** Sabse zyada wahi galat hota hai.

Aam galtiyan:

- Koi check hi nahi, to balances negative ho jaate hain.
- Refuse test `x >= balance`.
- Balance ke liye `int`.
- C++ me reference ki jagah account ki copy.

Is chapter ke related sawaal: `shared-ticket-counter` (ek class jiske methods 2 numbers ko saath rakhte hain) aur `fraction-ladder` (ek type jo apni value ko ek safe, normal form me rakhta hai).

Interview follow-ups:

- **Agar har account −L tak ja sake (ek overdraft limit)?** Limit account me rakho aur tab refuse karo jab balance − x < −L. Sirf `withdraw` badalta hai.
- **Agar har account ke reject hue withdrawals batane hon?** `Account` me ek private field `rejected` jodo, jo `withdraw` ke andar badhe, aur uska getter.

**Revision card:** private 64-bit balance; `withdraw` tab refuse karta hai jab `x > balance` aur false lautaata hai; barabar allowed hai; C++ me `Account&` lo.

**Rule ko object ke andar rakho, aur bahar ki koi line use tod nahi sakti.**
