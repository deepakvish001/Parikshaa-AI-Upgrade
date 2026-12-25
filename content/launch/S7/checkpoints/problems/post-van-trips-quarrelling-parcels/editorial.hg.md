## Samasya

**Saare parcels ko kam se kam allowed van loads me baanto.**

```text
Input    Output
3 1 10   2
4 5 6
1 3
```

Parcel 1 aur 3 alag hone chahiye, to ek trip mumkin nahi; 1-2 saath aur 3 akela, do trips.

## Samasya samjho

- Trip tab allowed hai jab wazan fit ho aur andar koi forbidden pair na ho.
- Har parcel theek ek trip me jaata hai.
- Trips ka order matter nahi karta.

> **Note:** 14 parcels tak sirf 16384 sets hain, har set ko dekhna aasaan hai.

## Hal tak pahuncho

### Example 1: ek jhagde wale chaar parcels

cap 10, wazan 6, 4, 5, 5 aur parcel 3 aur 4 me jhagda. Parcel 1 aur 2 se 10 banta hai. 3 aur 4 se bhi 10 banta par saath nahi ja sakte. To teen trips: 1-2, phir 3, phir 4.

**Kyun ye example?** Sirf wazan se do trips hoti, forbidden pair ise badal deta hai.

### Brute force

Parcels ko ek-ek karke purani ya nayi trip me daalo aur har tareeka try karo. Tareeke factorial se bhi tez badhte hain.

### Optimal

Pehle har set ke liye tay karo ki wo legal trip hai ya nahi, sabse chhote parcel ke bina wale set se banakar. Phir sets chhote se bade solve karo. Set ke kisi bhi plan me ek trip me uska sabse chhota parcel hota hai. Aisi har legal trip try karo aur bache parcels ke jawab me ek jodo. Sab sets ke sab subsets dekhna kareeb 3 ki power n steps hai.

## Code likho

Input padho, `fewestTrips` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:post-van-trips-quarrelling-par-run]]

Time complexity O(3^n) hai aur extra space O(2^n) hai.

Aam galti: wazan se greedy packing karna, jo bina forbidden pairs ke bhi fail hoti hai.

**Sabse chhote item ka group tay karo, baaki solve karo.**
