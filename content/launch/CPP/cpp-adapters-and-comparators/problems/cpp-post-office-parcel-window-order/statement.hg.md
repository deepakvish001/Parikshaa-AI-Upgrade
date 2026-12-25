Post office ki ek window par parcels line mein hain. Har parcel ki ek class (`1`, `2` ya `3`), grams mein weight aur ek arrival stamp hai. **Agla parcel** aise chunte hain:

1. chhoti class pehle jaati hai;
2. same class mein halka parcel pehle jaata hai;
3. class aur weight dono same: chhota arrival stamp pehle jaata hai.

`priority_queue<Parcel, vector<Parcel>, ServeAfter>` ke liye **comparator `ServeAfter` likho**. `Parcel` mein `int` members `id`, `cls`, `grams` aur `stamp` hain; line ke kisi bhi do parcels ka `stamp` same nahi hota.

Program likha hua hai. `A` parcel jodta hai, `S` agle parcel ko serve karta hai, aur `R` agle parcel ko line mein wapas bhejta hai: use ek naya, sabse bada stamp milta hai.
