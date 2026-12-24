## Samasya

**Kisi bhi kram me aaye planned statuses rakho aur batao ki diye gaye time par har person kya dikhata hai.**

```text
Input      Output
6          0
S 1 50 7   0
S 1 20 4   7
Q 1 60     1
C 1 50     4
Q 1 60     0
Q 1 10
```

50 wali entry pehle judti hai aur 20 wali baad me. 60 par jawab 7 hai, aur 50 cancel karne ke baad 4.

## Samasya samjho

- Ek entry person aur time dono se pehchaani jaati hai.
- Sawaal time ke baad na ho aisi aakhri entry leta hai, chahe wo pehle judi ho.
- `0` matlab abhi koi entry nahi.

> **Note:** Sorted list chhoti aur search me tez hai par insert me items khisakte hain; tree map har entry par zyada memory leta hai aur har operation logarithmic rakhta hai.

## Hal tak pahuncho

### Example 1: kram se hatkar judi teen entries

Time 40 par 9, time 10 par 2, time 25 par 5 plan karo. Sorted times 10, 25, 40 hain. Time 30 par floor 25 hai, to 5. 25 cancel karo, to wahi sawaal 2 deta hai.

**Kyun ye example?** Jodne ka kram time ke kram se alag hai, aur delete se dikhta hai ki purani entry wapas aati hai.

### Brute force

Har person ka saada map rakho aur har sawaal par uske saare times padho. 20000 entries aur 20000 sawaal par ye karodon steps hain.

### Optimal

Har person ke times kram me rakho. Jawab ke liye poochhe gaye se bada pehla time dhoondho aur ek kadam peeche jao; uske pehle kuch na ho to 0. Tree map ye aur dono changes logarithmic time me karta hai.

## Code likho

Ek `StatusPlan` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:scheduled-status-messages-run]]

Time complexity O(q log q) with a tree map hai aur extra space O(q) hai.

Aam galti: naye times end me jodkar binary search karna, ya pehla chhota na ho wala time lekar theek us pal ki entry chhodna.

**Keys kisi bhi kram me aayen aur floor chahiye ho, to ordered map uthao.**
