## Samasya

**Pata karo ki sheds ki line saare parcels ka forward aur backward kaam kab khatam karti hai, aur sheds ka kitna time khaali gaya.**

```text
Input   Output
1       18.000000 0.472222
2 2
2 1
1 0
1 2
1 1
1 0
```

Aakhri forward kaam 10 par aur aakhri backward kaam 18 par khatam hota hai; do sheds apne 36 mein se 19 seconds kaam karte hain, isliye 17/36 idle hai.

## Samasya samjho

- Har kaam do cheezon ka intezaar karta hai: apna parcel aur apna shed.
- Setup time har parcel par lagta hai, dono taraf.
- Idle time har shed ke liye 0 se `T` tak gina jaata hai, pehle kaam se pehle aur aakhri kaam ke baad bhi.

> **Note:** Lautta hua kaam kabhi chalte forward kaam se nahi takraata. Aakhri shed apna forward kaam baaki sab ke baad khatam karta hai.

## Hal tak pahuncho

### Example 1: do shed ki line aur ek dheema parcel

Ek shed par parcels 0, 1 aur 9 par aate hain, work 5, 2 aur 3 hai. Work ka running sum 5, 7, 10 hai. Arrival minus pehle ka work 0, −4, 2 hai, aur uska running maximum 0, 0, 2. Dono ka jod 5, 7, 12 hai: teesra parcel 9 par shuru hota hai, 2 ke intezaar ke baad.

**Kyun ye example?** Doosra parcel shed ka intezaar karta hai, teesra shed ko intezaar karwata hai. Dono baatein ek hi line se nikalti hain.

### Brute force

Parcels ko ek ek karke lo aur andar sheds par chalo. 450 sheds aur 50,000 parcels par ye plain Python ke 45 million steps hain, bahut dheema.

### Optimal

Loops ko palat do. Ek shed ke liye finish = max(arrival, pehle ka finish) + work ko kholo. Ye kisi arrival aur us parcel se aage ke saare work ka sabse bada jod hai. Work ka running sum maximum se bahar aata hai, aur baaki kaam running maximum karta hai. Finish times ki row mein belt jodkar agle shed ko do. Phir saare parcels ko aakhri forward kaam ke ant par rakho aur wapas chalo.

## Code likho

Input padho, `line_day` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(S * m) hai aur extra space O(m) hai.

Aam galti: "Stages ka jod plus (m − 1) guna sabse dheemi stage" lagana. Ye tabhi sahi hai jab saare parcels barabar hon.

**Line din ke dono siron par khaali rehti hai; zyada parcels use bharte hain, jab tak setup time fayda na kha jaaye.**
