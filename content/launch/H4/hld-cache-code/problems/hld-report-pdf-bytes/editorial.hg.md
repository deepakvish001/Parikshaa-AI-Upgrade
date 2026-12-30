## Samasya

**Jo PDFs log use karte hain unhe rakho, bytes ki ek hadd ke andar jo kabhi paar na ho.**

```text
Input             Output
9                 evicted nobody
100               evicted nobody
put asha 40 a1    evicted nobody
put ravi 30 r1    a1
put meena 30 m1   evicted ravi meena
get asha          90
put kabir 50 k1   miss
used              a1
get ravi
get asha
```

40, 30 aur 30 shelf bhar dete hain. `asha` ko padhne se `ravi` sabse purana ho jaata hai. 50 bytes ke liye `ravi` aur `meena` dono evict hote hain, aur uske baad 90 bytes use me hain.

## Samasya samjho

- Ek bada PDF kai chhote PDFs ki jagah le sakta hai, isliye `put` loop me evict karta hai, sirf ek baar nahi.
- Rakhne se pehle evict karo. Tab shelf budget se upar kabhi nahi jaati, ek pal ke liye bhi nahi.
- Bytes ka jod ek number me rakho aur use wahin badlo jahan PDF aata ya jaata hai.

> **Note:** Jis naam ki copy badli, wo evict nahi hua. Jo evictions gin kar dekhta hai ki shelf chhoti to nahi, use ye nahi ginna chahiye.

## Hal tak pahuncho

### Example 1: ek copy jo badi ho jaati hai

Budget 10, aur `a`, `b`, `c` 3 bytes ke. `b` phir 8 ke saath aata hai. Pehle uske 3 bytes khaali hote hain: 6 use me hain. 6 + 8 10 se zyada hai, isliye `a` jaata hai, phir `c`. `b` 8 bytes ke saath akela hai.

**Kyun ye example?** Agar loop ke samay purani copy wahin hoti, to `b` khud ko evict kar sakta tha aur apni hi list me aa jaata.

### Brute force

Har PDF ke saath aakhri use ka number rakho aur sabse chhota dhoondho. Tab har eviction poori shelf padhta hai.

### Optimal

Dictionary ko hi use ke kram me rakho. Read PDF ko nikal kar phir daalta hai, to wo aakhir me chala jaata hai; pehli key hamesha agli jaane wali hai. Har `put` ke badle ek PDF zyada se zyada ek baar evict hota hai, isliye average me har call ka kaam constant rehta hai.

## Code likho

Ek `PdfShelf` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per call, evictions spread over the puts hai aur extra space O(n) for n PDFs kept hai.

Aam galti: Bahut bade PDF ko baaki sab jaisa maan lena. Tab loop shelf khaali kar deta hai, phir bhi jagah nahi milti, aur har reader usi pal dheeme storage par jaata hai. Ye sawaal sabse pehle poocho. Aur purani copy zaroor hatao: jo report nahi mili wo phir se laayi jaati hai, galat report par log bharosa kar lete hain.

**Items nahi, bytes gino, aur naye ko jaanchne se pehle purane ki jagah khaali karo.**
