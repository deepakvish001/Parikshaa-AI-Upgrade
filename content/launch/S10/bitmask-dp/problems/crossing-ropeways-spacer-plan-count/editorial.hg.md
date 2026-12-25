## Samasya

**Har neeche wale station ko apne alag upar wale station se rassi aur spacer ke kam se kam kharche me jodo, aur saste plans gino.**

```text
Input   Output
3 4     8 1
5 1 9
1 6 9
9 9 2
```

Plan 1-2, 2-1, 3-3 rassiyon ke 4 aur apne ek crossing ke 4 deta hai. Seedha plan 13 deta hai aur use spacer nahi chahiye.

## Samasya samjho

- Crossing wo joda `i1 < i2` hai jinke upar wale station ulte kram me hain.
- `-1` us rassi ko poori tarah hata deta hai.
- Ginti poore plans ki hai, isliye alag choices se aane wale barabar kharche jud jaate hain.

> **Note:** Spacer muft ho aur sab kharche barabar, to 18! plans me se har ek sasta hai, isliye ginti ko 64 bits chahiye.

## Hal tak pahuncho

### Example 1: do station aur ek tie

p = 2 lo, pehli row me kharche 1 0 aur doosri me 0 1. Set {1} ka kharcha 1 hai aur set {2} ka 0. {1} se neeche wala station 2 upar 2 leta hai: total 2. {2} se wo upar 1 leta hai aur pehli rassi ko kaatta hai: 0 + 0 + 2 = 2. Poore set ka kharcha 2 hai, 2 tareekon se.

**Kyun ye example?** Isme dikhta hai ki spacer doosri rassi jodte waqt lagta hai, aur do ginti jud jaati hain.

### Brute force

Saare n! plans aazmao aur har ek ke crossings gino. 18 stations ke liye ye karib 6 quadrillion plans hain.

### Optimal

Rassiyan neeche wale stations ke kram me baandho. Jab agli rassi upar station j par jaati hai, to wo theek unhi purani rassiyon ko kaatti hai jo j se upar khatam hoti hain. Unme se kis neeche wale station ne kya liya, isse farak nahi padta. Isliye state used upar stations ka set hai, aur uska size batata hai ki agla neeche wala station kaunsa hai. Har set ke liye sabse chhota kharcha aur tareekon ki ginti rakho; behtar kharche par ginti reset karo aur barabar par jodo.

## Code likho

Input padho, `cheapestRopes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:crossing-ropeways-spacer-plan-run]]

Time complexity O(2^n · n) hai aur extra space O(2^n) hai.

Aam galti: pehle rassiyan chun kar baad me spacer jodna. Spacer ye badal dete hain ki kaunsi rassi lena faydemand hai.

**Jab agle item ka extra kharcha sirf is par depend kare ki kya pehle liya ja chuka hai, to set hi poora state hai.**
