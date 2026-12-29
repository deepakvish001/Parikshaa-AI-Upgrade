## Samasya

**Dono taraf ek hi chhoti cleaning karke har reading ko Meera ke texts se milao, aur batao ki cleaning ne kaunse answers bachaye.**

```text
Input
1
{"answers": [{"id": 11, "read": "STAFF NURSE.", "accepted": ["Staff Nurse"]}, {"id": 12, "read": "Lab Technician", "accepted": ["Lab Technician", "Lab Tech"]}, {"id": 13, "read": "Ward Boy", "accepted": ["Ward Assistant"]}, {"id": 14, "read": null, "accepted": ["Dialysis Technician"]}]}

Output
{"rescued": [11], "right": 2, "wrong": [13, 14]}
```

Resume 11 cleaning ke baad milta hai, 12 us se pehle hi milta tha, 13 aur 14 nahi milte. Isliye do sahi hain, aur sirf 11 rescued hai.

## Samasya samjho

- `accepted` mein kai spellings ho sakti hain jinse desk khush hai.
- Khaali `accepted` bhi ek jawab hai: is resume mein koi job nahi likhi.
- `rescued` se Meera theek wahi answers dekh sakti hai jinhe cleaning ne galat se sahi kiya.

> **Note:** Cleaning ka har rule report mein likha hona chahiye. Agar score isliye badha ki cleaning dheeli hui, to reader behtar nahi hua.

## Hal tak pahuncho

### Example 1: ek hospital ki list ki teen readings

Accepted hai `O.T. Nurse`. `o.t.  nurse,` ban jaata hai `o.t. nurse`, yaani sahi aur rescued. `OT Nurse` `ot nurse` hi rehta hai aur galat hai, jab tak desk wo spelling apni list mein na jode.

**Kyun ye example?** Ye dikhata hai ki nayi spelling maanna desk ka faisla hai, cleaning ki ek aur line nahi.

### Brute force

Saaf text letter by letter banao aur loop mein har accepted text se milao. Time utna hi lagta hai, par code mein rules dekhna mushkil hai.

### Optimal

`clean` ek baar likho aur dono taraf ko us se guzaaro. Khaali list pehle tay karo, phir membership dekho. `rescued` ke liye raw texts ek baar aur milao. Har letter bas kuch hi baar padha jaata hai.

## Code likho

Input padho, `mark_titles` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total text) hai aur extra space O(total text) hai.

Aam galti: Sirf reader ka text saaf karna. Meera ki list bhi haath se type hui hai, us mein bhi bade letters, dots aur double spaces hain.

**Dono taraf unhi thode se rules se saaf karo, aur dikhao ki cleaning ne kya badla.**
