Ek post office mein har parcel ki ek slip hoti hai, ek simple object. Front counter ke clerks use kharab nahi kar sakne chahiye.

**`guardSlip(slip, rules)` likho.** Ye `slip` ka ek view return karta hai. View se padhne par wahi milta hai jo `slip` mein abhi hai. `rules` ek object hai: slip ke har allowed field ke liye `rules[name]` `{ min, max }` hai.

View se write, `view[name] = value`, is order mein check hota hai:

1. `name` `rules` ka field nahi hai: `ReferenceError` throw karo.
2. `value` whole number nahi hai: `TypeError` throw karo.
3. `value` `min` se chhoti ya `max` se badi hai: `RangeError` throw karo.
4. Warna value seedhe `slip` mein store hoti hai.

`delete view[name]` hamesha `TypeError` throw kare. Back office `slip` mein direct likhta hai, wahan koi check nahi lagta.
