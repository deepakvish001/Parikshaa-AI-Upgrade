## Samasya

**Indore ke ek mele me `k` ticket counters hain. Har counter ek-ek karke tickets bechta hai. 3 tarah ke operations ka jawab do: `inc i` (counter i ek ticket bechta hai), `get i` (print karo counter i ne kitne tickets beche) aur `total` (print karo saare counters ne milkar kitne tickets beche).**

```
Input:
3 9
inc 2
inc 2
inc 1
get 2
total
get 3
inc 3
get 1
total

Output:
2
3
0
1
4
```

Counter 2 do 2 tickets bechta hai aur counter 1 ek 1. To `get 2` 2 print karta hai aur `total` 3. Counter 3 ne abhi tak kuch nahi becha, to `get 3` 0 print karta hai. Counter 3 ke ek ticket bechne ke baad total 4 hai.

## Samasya samjho

Pehle dheere padho aur sawaal poochho.

> **Note:** Interview me kuch bhi design karne se pehle operations gino. "Kitne counters, kitne operations, aur kaunsa operation sabse zyada poocha jaata hai?" yahan poora design yahi tay karta hai.

Statement ko tod kar dekho:

- **Har counter ki apni ginti hai.** Counter 2 par bikri counter 1 ko nahi badalti.
- **Poore mele ka ek number bhi hai:** total. Ye kisi ek counter ka nahi hai.
- **Sirf `get` aur `total` print karte hain.** `inc` kuch print nahi karta.

Hal ka dhaancha:

```
inc i  -> nothing
get i  -> count of counter i
total  -> sum of all counts
```

### Input ke sawaal

- Kitne counters? **1 se 10^5.** Counters 1 se k tak numbered hain.
- Kitne operations? **1 se 10^5.**
- Kya print karne ko hamesha kuch hai? **Haan**, kam se kam ek `get` ya `total`.

### Output ke sawaal

- Ek ginti kitni badi ho sakti hai? Zyada se zyada q, yaani **10^5**. `int` kaafi hota, par references phir bhi 64-bit use karte hain: iska koi kharcha nahi.

## Hal tak pahuncho

Chalo kuch operations haath se karte hain.

**Example 1:** upar wala sample → 2, 3, 0, 1, 4.

**Kyun ye example?** Isme teeno 3 operations mile hue hain, aur ye ek aise counter (3) ke baare me poochhta hai jisne abhi kuch nahi becha. Ginti 0 se shuru honi chahiye, gayab nahi.

**Example 2:** ek counter: `total`, `inc 1`, `get 1`, `total` → 0, 1, 1.

**Kyun ye example?** 1 counter ke saath uski apni ginti aur total hamesha barabar hain. Aur pehla `total` kisi bhi bikri se pehle aata hai, to use 0 print karna chahiye.

**Example 3:** 10^5 counters, aur har doosra operation `total` hai.

**Kyun ye example?** Ye speed jaanchta hai. Agar `total` dheema hai, to yahin dikhega.

Observations:

- Har counter ko apna number chahiye. Ye ek **instance field** hai: har object ki ek copy.
- Total ek number hai jo sab share karte hain. Ye ek **static field** hai (class field bhi kehte hain): poori class ki ek copy.
- Har `inc` dono badalta hai: apni ginti aur total.

### Brute force

Sirf gintiyan rakho. `total` par saari k gintiyan jodo.

```
on inc i:  sold[i] = sold[i] + 1
on get i:  print sold[i]
on total:  s = 0; for each counter c: s = s + sold[c]; print s
```

Ye saaf taur par sahi hai. Par `total` me k kadam lagte hain. 10^5 counters aur 10^5 tak operations ke saath ye 10^10 kadam tak hai. 3 · 10^4 totals bhi 3 · 10^9 kadam lete hain, jo C++ me 1 second ke liye bahut dheema hai, aur Python me to bilkul bekaar.

### Optimal

Jab koi poochhe tab gintiyan mat jodo. Total ko hamesha taiyaar rakho. Har bikri ek method, `inc()`, se guzarti hai, aur wo method counter ki apni ginti me **aur** shared total me 1 jodta hai. Phir `total` sirf ek number padhta hai: O(1).

```
class Counter:
    static total = 0      // one for the whole class
    sold = 0              // one per counter (private)
    inc():   sold = sold + 1; total = total + 1
    get():   return sold
    static getTotal(): return total
```

Ye **encapsulation** bhi hai. `sold` private hai, to use badalne ka ek hi tareeka hai `inc()`. Kyunki `inc()` hamesha dono number update karta hai, total kabhi gintiyon ke jod se alag nahi ho sakta. Agar class ke bahar ka code seedha `sold++` likh paata, to ek din koi total bhool jaata.

Ab lalchane wala galat raasta. `static` shabd bekasoor lagta hai, aur kuch log `sold` ko bhi static bana dete hain, "achhe se share karne ke liye". **Lekin ye galat jawab deta hai!** Static field ki poori class me sirf ek copy hoti hai. To ab saare k counters ek hi `sold` share karte hain, aur sample me `get 3` 0 ki jagah 3 print karta hai. Sirf total static hona chahiye.

> **Note:** Instance field: har object ki apni copy. Static field: class ki ek copy, aur har object use dekhta hai. `static` likhne se pehle poochho "ye ek counter ka hai, ya sabka?"

**k objects banana.** Yahan C++ aur Java alag tarah se chalte hain.

- C++ me `vector<Counter> counters(k + 1);` k + 1 alag objects banata hai, har ek ka apna `sold`. Par ek nikalte waqt dhyaan do: `Counter c = counters[i];` ek **copy** banata hai, aur phir `c.inc()` copy ko badalta hai, vector wale counter ko nahi. Reference `Counter& c = counters[i];` likhta hai taaki `c` asli object ho.
- Java me `new Counter[k + 1]` `null` references ka array banata hai, objects nahi. Har slot ke liye `counters[i] = new Counter()` likhna padta hai. Ek jaal hai `Arrays.fill(counters, new Counter())`: ye **ek** object banata hai aur har slot me wahi reference daal deta hai, to saare counters chupke se ek hi counter hain.

> **Note:** Python me `Counter.total += 1` likho, `self.total += 1` nahi. Doosra wala class ki value padhta hai aur phir isi ek object par naya field bana deta hai, to shared total kabhi nahi badalta.

## Code likho

Pehle sanity checks:

- Kya sirf total static hai?
- Kya `inc()` dono number update karta hai?
- Kya k alag counter objects hain (koi shared reference nahi, koi galti wali copy nahi)?
- Tez input aur ek output string: 10^5 operations tak.

[[code-tabs]]

C++ `inline static long long total` (C++17) use karta hai, to static field ko class ke bahar alag definition nahi chahiye. Java `private static long total` aur `private long sold` use karta hai. Java me `StreamTokenizer` word `inc`, `get` ya `total` ko `sval` me aur counter number ko `nval` me deta hai. C me classes nahi hoti, to wo gintiyon ka ek array aur ek global total rakhta hai.

## Jaancho aur seekho

Chalo code ko 3 counters aur 8 operations par chalate hain, aur har counter ki apni ginti ko shared total ke saath dekhte hain.

[[visual:ticket-dry-run]]

**Time complexity (samay):** har operation O(1), kul O(k + q), k objects banana mila kar. Brute force har `total` par O(k) tha, O(k · q) tak.

**Space complexity:** O(k): har counter ka ek chhota object, aur ek shared total.

Dilchasp observations:

- **Static field ek chalta hua jawab hai.** Har badlaav par use update karna, har sawaal par dobara ginne se sasta hai.
- **Encapsulation 2 numbers ko saath rakhta hai.** Ek hi method dono badalta hai, to wo kabhi alag nahi hote.
- **Ek object ya kai, ye asli sawaal hai.** C++ me copy aur Java me shared reference, dono chupchaap bugs hain.

Aam galtiyan:

- `sold` ko static banana.
- Har `total` par saare counters jodna.
- Java me `Arrays.fill(counters, new Counter())`, ya C++ me `Counter c = counters[i]` (ek copy).

Is chapter ke related sawaal: `overdraft-guard` (ek class jo balance ko sirf methods se badalne deti hai) aur `node-chain-follow` (objects jo doosre objects ke references rakhte hain).

Interview follow-ups:

- **Agar counter ticket cancel bhi kar sake?** `dec()` jodo, jo dono numbers se 1 ghataata hai. Total O(1) hi rehta hai.
- **Agar kisi bhi pal sabse vyast counter chahiye?** Ek doosra chalta hua jawab rakho, `inc()` me update: agar is counter ki nayi ginti best se zyada hai, to wahi best ban jaata hai.

**Revision card:** apni ginti = instance field, shared total = static field; `inc()` dono update karta hai, to `total` O(1) hai; k alag objects banao.

**Poochho kya ek object ka hai aur kya sabka, aur static keyword apni jagah khud le leta hai.**
