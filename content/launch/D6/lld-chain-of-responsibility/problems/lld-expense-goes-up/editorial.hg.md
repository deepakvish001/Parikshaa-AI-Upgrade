## Samasya

**Kharche ko officer se officer tak upar jaane do jab tak unme se koi approve na kar sake.**

```text
Input                Output
7                    asha
officer asha 500     binod
officer binod 5000   nobody
next asha binod      4000
claim asha 300
claim asha 4000
claim asha 9000
signed binod
```

300 Asha ki limit ke andar hai. 4000 nahi hai, isliye wo Binod se poochhti hai, jo kar sakta hai. 9000 dono ke liye zyada hai, aur Binod ke upar koi nahi, isliye jawab `nobody` hai. Binod ke jod mein sirf 4000 hai.

## Samasya samjho

- Call karne wala ek officer se baat karta hai aur nahi jaanta ki jawab kaun dega.
- Chhutti par hona mana karna nahi hai: kharcha aise aage jaata hai jaise limit se zyada ho.
- Jod uska hai jo approve karta hai, unka nahi jinhone kharcha aage badhaya.

> **Note:** Isi ko chain of responsibility kehte hain: ek hi method wale objects ki line, jisme har ek khud tay karta hai ya aage badhata hai.

## Hal tak pahuncho

### Example 1: school trip ka fund

Class teacher 200 tak approve kar sakta hai, vice principal 100 tak aur principal 900 tak. 150 ka kharcha 200 ke andar hai, isliye teacher sign karta hai. 700 ka kharcha teacher aur vice principal se aage jaata hai, aur principal sign karta hai.

**Kyun ye example?** Beech wale ki limit chhoti ho sakti hai, isliye chain ka kram maayne rakhta hai, limits ka size nahi.

### Brute force

Ek function likho jo officers ki list par chale aur limits milaye. Chhota hai, par use pata hona chahiye ki har approver andar se kaisa hai. Board ke paas limit nahi hai, isliye uske liye ek aur `if` chahiye.

### Optimal

Har `Officer` ko apni limit, apna jod aur upar wale `Approver` ka ek reference do. `approve` apna niyam dekhta hai, warna `next.approve(amount)` return karta hai. Officer ko sirf interface dikhta hai, isliye wahan board, computer ya committee kuch bhi ho sakta hai. Program chalte hue bhi chain phir se jodi ja sakti hai, kyunki kram ki copy kisi aur ke paas nahi hai.

```text
            «interface»
             Approver <-----------+
          approve(amount)         | next, 0..1
            ^        ^            |
            |        |            |
         Officer   Board          |
            |      (the program's)|
            +---------------------+
     setNext, setAway, approve, total
```

## Code likho

Ek `Officer` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) for a claim that passes k people hai aur extra space O(k) hai.

Aam galti: Poochhna ki agla kaun hai, ya jaldi chunne ke liye uski limit padhna. Jab tak sab `Officer` hain chalta hai, aur pehle `Board` par fail hota hai.

**Jo tum tay kar sakte ho wo tay karo, aur baaki aage do bina ye dekhe ki kaun lega.**
