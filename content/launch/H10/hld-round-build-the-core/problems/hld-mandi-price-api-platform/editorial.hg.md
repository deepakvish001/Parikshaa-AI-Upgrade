## Samasya

**API becho: jaano kaun call kar raha hai, har account ko uske plan me rakho, aur har unit ka bill ek hi baar banao.**

```text
Input
14
{"grace": 100, "plans": {"shop": {"fee": 5000, "free": 10, "price": 1000, "rate": 2}}}
open app shop
make_key 0 app
make_key 0 app
call 5 k1 q1 7
call 6 k2 q2 7
call 7 k1 q3 1
call 8 k2 q1 7
replace 10 k1
call 70 k1 q3 7
call 110 k1 q4 1
replace 111 k1
bill app 0
bill app 1

Output
k1
k2
q1 ok
q2 ok
q3 slow down
q1 ok
k3
q3 ok
q4 bad key
no key
app total 5011 k1=7 k2=4
app total 5000
```

`q1` aur `q2` minute 0 ka rate bhar dete hain. `q1` ke repeat ka kuch nahi lagta. `q3` ek minute baad accept hota hai. 11 paise ka charge 7.33 aur 3.66 me banta hai: pehle 7 aur 3, aur aakhri paisa us key ko jiska zyada hissa kata.

## Samasya samjho

- Rate aur request ids account ke hain, units key ke.
- Mana ki gayi call koi nishaan nahi chhodti, isliye uska repeat nayi call hai.
- Plan ka ek pehla month hota hai, aur beete hue months ka plan wahi rehta hai.

> **Note:** Checks ka kram ek vaada hai. Repeat rate se pehle aata hai, kyunki uska kaam ho chuka aur gina ja chuka hai.

## Hal tak pahuncho

### Example 1: teen teams aur das paise

Teen keys barabar units leti hain, aur charge 10 hai. Har hissa 3.33 hai. Alag-alag round karne par jod 9 banta hai, upar round karne par 12. Neeche 3, 3, 3 karo, dekho ki 1 kam hai, aur use pehle bani key ko do: 4, 3, 3.

**Kyun ye example?** Customer lines ko jodta hai. Ek paise ka farak bhi shikayat laata hai, aur bharosa saath le jaata hai.

### Brute force

Sirf accept hui calls rakho aur har sawaal par phir gino. 4000 lines me har call 4000 tak purani calls padhti hai.

### Optimal

Har account ke liye minute ke saath ek counter, request ids ka ek set, aur account, month aur key se units rakho. Bill us month ka plan dhundhta hai, poore account ka ek charge nikalta hai, phir `divmod` se baant-ta hai. Remainders batate hain ki kam pade paise kise milein.

## Code likho

Ek `Platform` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per call, O(keys) per bill hai aur extra space O(accepted requests + keys · months) hai.

Aam galti: Har key ka daam alag nikal kar jod dena. Tab free units aur rounding kai baar lagte hain, aur ek nayi key banane se daam badal jaata hai.

**Total ek baar nikalo, aur lines ko uske peeche chalao.**
