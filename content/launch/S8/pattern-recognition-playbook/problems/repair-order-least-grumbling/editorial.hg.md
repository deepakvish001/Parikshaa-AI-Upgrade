## Samasya

**Phones ka kram banao, aur zyada se zyada ek bhej do, taaki badbadane ke points ka total sabse chhota ho.**

```text
Input   Output
4       11
3 1
1 2
4 4
2 1
```

Best kram ka kharcha 39 hai. 4 minute aur weight 4 wala phone bhejne se 28 bachte hain, to 11 bachta hai.

## Samasya samjho

- `t` kaam ka time hai aur `w` batata hai maalik kitni tezi se badbadata hai.
- Points phone ready hone ke minute tak gine jaate hain.
- Bheja hua phone na kharcha deta hai na time leta hai.

> **Note:** Total 2^31 se bahut upar ja sakta hai, to 64 bit lo.

## Hal tak pahuncho

### Example 1: teen phones aur ek bhaari maalik

Phones lo (2 minute, weight 1), (1, 3) aur (3, 3). Minutes per weight se kram (1, 3), (3, 3), (2, 1) hai, finish times 1, 4 aur 6, aur points 3, 12 aur 6, total 21. Beech wala phone bhejne se uske 12 points bachte hain aur peeche wale ke 3 minute bhi, yaani 3 points aur, kul 15. Jawab 6.

**Kyun ye example?** Isse dikhta hai ki bachat ke do hisse hain: hataye gaye maalik ke points aur peeche walon ka bacha time.

### Brute force

Har phone ko bheja hua maan kar baaki ke har kram ko aazmao. 12 phones par hi ye billions kram ho jaate hain.

### Optimal

Do padosi dekho jinke minutes `a`, `b` aur weights `p`, `q` hain. Pehle wale ko pehle rakhne se doosre par `q·a` judta hai; ulta rakhne se `p·b`. To pehla aage tab ho jab `a·q < b·p`, yaani kam minutes per weight. Ek baar sort karo. Phone hatane se baaki ka kram nahi badalta. Uski bachat uska apna `w × C` aur uske minutes guna peeche ka total weight hai. Sorted line par ek baar chalo aur sabse badi bachat rakho.

## Code likho

Input padho, `leastGrumbling` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:repair-order-least-grumbling-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sirf repair time se sort karna, jo har maalik ki badbadane ki speed ko bhool jaata hai.

**Do padosiyon ko swap karke kram nikaalo, phir prefix aur suffix sum se hatane ka hisaab lagao.**
