`priority_queue<Parcel, vector<Parcel>, ServeAfter>` ke liye **comparator `ServeAfter` likho**. `Parcel` mein `int` members `id`, `cls` (class `1`, `2` ya `3`), `grams` aur `stamp` hain; kisi do parcels ka `stamp` same nahi. **Agla parcel** aise chunte hain:

1. chhoti class pehle;
2. same class mein halka parcel pehle;
3. class aur weight same: chhota arrival stamp pehle.

Program likha hua hai. `A` parcel jodta hai, `S` agle parcel ko serve karta hai, aur `R` agle parcel ko line mein wapas bhejta hai: use ek naya, sabse bada stamp milta hai.
