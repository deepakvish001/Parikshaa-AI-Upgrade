`n` parcels ko `k` trucks me aise bharo ki har truck ka total weight barabar ho.

Parcel `i` ka weight `w_i` kg hai, aur har parcel poora ek truck me jaata hai. **Ho sake to `YES` aur neeche wali packing print karo; nahi to `NO`.**

Kaunsi packing print karni hai:

- Parcels ko bhaari se halke line me lagao; barabar weight input order rakhte hain. Jagahein positions `1, 2, ..., n` hain.
- Trucks ka number line me unke pehle parcel se: truck 1 me position 1, truck 2 me truck 1 se bahar ki pehli position, truck 3 me dono se bahar ki pehli, aur aise hi.
- Har truck ki positions badhte order me likho, aur wo acchi packing print karo jiski truck 1 ki list **dictionary order me sabse chhoti** ho; tie par sabse chhoti truck 2 list, phir truck 3.

Neeche wali search ki pehli milne wali packing yahi hai.

Trucks **ek-ek karke** bharo:

- `openTruck(t)` truck `t` ko line ke pehle free parcel se shuru karta hai.
- `loadTruck(t, start, load)` truck `t` me, jisme `load` hai, parcels jodta hai. `start` se positions badhte order me try karo: pehle truck **ke andar**, wo fail ho tabhi **bahar**. Theek bharte hi `openTruck(t + 1)` call karo.

Prune:

- `k` total ko divide na kare to `NO`; warna `target = total / k`.
- `target` se bhaari parcel ho to `NO`.
- Truck kabhi `target` se aage nahi.
- `k - 1` trucks bhar jaayein to bache parcels aakhri truck hain.
- **Barabar weight:** kisi step par parcel fail ho to usi weight ke baaki free parcels us step par chhodo.
- **Bound:** load plus yahan se aage ke saare free parcels `target` se kam hon to step roko.
- **Fail fast:** parcel ne truck theek bhar diya aur branch phir bhi fail hui to step roko.

`packTrucks(w, k)` likho (Python aur C me: `pack_trucks`) jo har parcel ka truck, ya kuch nahi, lautaye. Trucks parcels ke **input order** me print karo.
