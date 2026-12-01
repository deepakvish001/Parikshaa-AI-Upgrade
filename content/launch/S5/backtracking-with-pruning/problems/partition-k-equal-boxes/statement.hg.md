Surat ki Patel Roadways me Diwali ka season hai. Company Kolkata ke liye sarees ke `n` parcels bhej rahi hai, aur parcel `i` ka wajan `w_i` kg hai. Safar ke liye uske paas `k` trucks hain. Toll aur diesel har truck ke hisaab se lagta hai, isliye manager Hetal ben chahti hain ki **har truck bilkul barabar total wajan le jaaye**. Koi parcel khola nahi jaata: har parcel poora ek hi truck me jaata hai.

**Kya parcels ko `k` trucks me aise pack kiya ja sakta hai ki saare loads barabar hon? Agar haan, to `YES` aur ek packing print karo. Agar nahi, to `NO` print karo.**

Kai packings chal sakti hain, isliye hum tay karte hain ki kaun si print karni hai:

- Parcels ko sabse bhaari se sabse halke tak line me lagao. Barabar wajan wale parcels apna input kram rakhte hain. Is line ki jagahen positions `1, 2, ..., n` hain.
- Trucks ko line me unke pehle parcel ke hisaab se number do. Truck 1 me position 1 hai. Truck 2 me wo pehli position hai jo truck 1 me nahi hai. Truck 3 me wo pehli position hai jo dono me nahi hai, aur aise hi aage.
- Har truck ki positions badhte kram me likho. Saari sahi packings me se wo print karo jiski truck 1 wali list **dictionary order me sabse chhoti** hai. Agar kai packings ka truck 1 ek hi hai, to unme se truck 2 ki sabse chhoti list lo, phir truck 3 ki, aur aise hi aage.

Ye theek wahi packing hai jo neeche wali search sabse pehle dhoondhti hai, isliye tumhe khud packings ki tulna nahi karni.

Trucks ko **ek-ek karke** bharo. Do recursive functions likho:

- `openTruck(t)` truck `t` ko line ke pehle free parcel se shuru karta hai.
- `loadTruck(t, start, load)` truck `t` me parcels jodta hai, jisme pehle se `load` hai. Ye `start` se aage ki positions badhte kram me try karta hai. Ek parcel pehle truck ke **andar** try hota hai, aur sirf jab wo branch fail ho tab use **bahar** chhoda jaata hai. Jab truck bilkul bhar jaaye, ye `openTruck(t + 1)` bulata hai.

Har kadam par prune karo:

- Search se pehle, agar `k` total wajan ko divide nahi karta, to jawab `NO` hai. Warna har truck ko `target = total / k` le jaana hai.
- Agar koi parcel `target` se bhaari hai, to jawab `NO` hai.
- Kabhi kisi parcel ko aise truck me mat daalo jo `target` paar kar jaaye.
- Jab `k - 1` trucks bhar jaayen, to free parcels ka wajan theek `target` hota hai, isliye wahi aakhri truck hain.
- **Barabar wajan:** agar ek kadam par koi parcel try hua aur fail hua, to us kadam par usi wajan ke baaki free parcels chhod do.
- **Bound:** agar load plus current position se aage ke saare free parcels bhi `target` se kam hain, to kadam rok do.
- **Fail fast:** agar kisi parcel ne truck ko bilkul bhar diya aur branch phir bhi fail hui, to kadam rok do.

`packTrucks(w, k)` likho (Python aur C me: `pack_trucks`) jo checks aur search chalata hai, aur har parcel ka truck lautata hai, ya packing na ho to kuch nahi.

Trucks ko parcels ke **input kram** me print karo: pehla number parcel 1 ka truck hai.
