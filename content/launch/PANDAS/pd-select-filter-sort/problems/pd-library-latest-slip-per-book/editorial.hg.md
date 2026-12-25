## Samasya

**Har member aur book pair ke liye sabse nayi slip kaunsi hai?**

```text
Input           Output
1               3 1:10 2:20 3:5
3
ravi atlas 10
sana atlas 20
ravi comics 5
```

Teeno slips teen alag pair batati hain, kyunki member ya book mein se kuch bhi badle to pair badal jaata hai, isliye teeno rehti hain.

## Samasya samjho

- Do slips repeat tab hain jab `member` aur `book` dono milte hon.
- Fine aur slip number se tay nahi hota ki slips repeat hain.
- Jo rows rehti hain unka order wahi rehta hai.

> **Note:** sabse nayi slip table mein sabse neeche wali hai, sabse bade fine wali nahi.

## Hal tak pahuncho

### Example 1: fine jo kam ho gaya

Slips hain: 1 meena poems 40, 2 meena maps 15, 3 meena poems 0. Pair meena aur poems do baar aata hai, isliye slip 1 hat jaati hai aur slip 3 fine 0 ke saath rehti hai. Slip 2 akeli hai, wo rehti hai. Jawab slips 2 aur 3 hai.

**Kyun ye example?** nayi value chhoti hai, isliye sabse bada fine chunna galat hota.

### Brute force

Slips par ek ek karke chalo aur dictionary mein har pair ke liye ab tak ki aakhri row ka number rakho. Baad wali slip pehle wali ko overwrite kar deti hai. Phir rakhi hui rows ko slip number se sort karke print karo. Ye linear aur seedha hai, par loop khud likhna padta hai.

### Optimal

`drop_duplicates` rows ko sirf `subset` wale columns par compare karta hai. `keep="last"` se table mein sabse neeche wali copy bachti hai, jo yahan sabse nayi hai. Bachne wali rows hilti nahi, isliye wo pehle se slip order mein hain.

## Code likho

Input padho, `latest_slips` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per case hai aur extra space O(n) hai.

Aam galti: `keep` ko default chhod dena, jo pehli yaani sabse purani slip rakhta hai.

**Hamesha do baatein bolo: kaunse columns repeat banate hain, aur kaunsi copy rehti hai.**
