## Samasya

**Van ke parcels ko follow karo aur jo kabhi utaare nahi gaye unhe gino.**

```text
Input   Output
5 10    4 14
4 5
3 3
6 6
5 5
2 7
```

Van parcels 1 aur 2 leti hai. Station 3 par parcel 2 utarta hai aur parcel 3 chadhta hai, to 10 kg. Parcel 4 se 15 kg hota hai, to sabse door jaane wala parcel 3 utaar diya jaata hai.

## Samasya samjho

- `dest[i]` batata hai ki parcel khud kahan utrega.
- Utaara hua parcel hamesha ke liye gaya.
- Destination barabar ho to baad wala parcel utarta hai.

> **Note:** Pahunche hue parcels ko dhoondhna nahi padta: wo sirf load kam karte hain.

## Hal tak pahuncho

### Example 1: destination par tie

Limit 5 kg lo aur parcels: 2 kg 9 tak, 3 kg 9 tak aur 2 kg 8 tak. Teesre se 7 kg hota hai. Do parcels 9 tak jaate hain, aur baad wala, 3 kg ka, utarta hai. Do parcels 4 kg ke saath pahunchte hain.

**Kyun ye example?** Tie wale dono parcels ke weight alag hain, to galat tie rule jawab ka weight badal deta hai.

### Brute force

Ek list rakho aur har utaare jaane wale parcel ke liye poori list dhoondho. 30000 parcels aboard aur 30000 removals par ye lagbhag ek billion steps hain.

### Optimal

Har parcel ko `dest · 2^17 + i` pack karo. Bada number door jaata hai, ya tie me baad me chadha, to max-heap sahi parcel deta hai. Load rakho, aur har destination ke liye wahan jaane wala weight. Station `i` par bucket `i` ghatao. Pahuncha hua parcel heap me rehta hai, par uski key van ke har parcel se chhoti hai, to van bhari hone par wo kabhi top par nahi aata. Parcel utaaro to uska weight load aur bucket dono se nikaalo.

## Code likho

Input padho, `brakeVanLoad` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:brake-van-puts-off-farthest-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: key ko 32 bits me pack karna, jo bade destinations par overflow hota hai.

**Time se hone wala removal aksar sirf ek ghatana hai, heap ka koi kaam nahi.**
