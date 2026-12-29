Batch calls se har parcel ka label lo, aur dobara sirf un hisson ko maango jo fail hue.

Ek mitti ke bartan ki dukaan ki batch call ne `200` kaha aur program ne "done" bola, par jawab ke andar zyada hisse fail hue the: chaalis parcel, gyarah label.

**`get_labels(courier, refs, size, rounds)` likho.** `refs` dukaan ki sheet ke parcel references ki list hai; ek reference do baar ho sakta hai, par chahiye ek hi baar. `courier.labels(group)` zyada se zyada `size` references ke liye ek call bhejta hai aur ye lautata hai:

- `{"status": 200, "results": [...]}`, har hisse ka ek dict: `{"ref": "P7", "status": 200, "label": "L-P7"}` ya `{"ref": "P8", "status": 503}`. Results **kisi bhi kram mein** aate hain, aur koi hissa **gayab** ho sakta hai;
- ya sirf `{"status": 503}`: poori call fail hui, aur group ke har reference ka yahi status hai.

Har round mein saare khule references sheet ke kram mein lo, `size` ke groups mein kaato (aakhri chhota ho sakta hai) aur isi kram mein bhejo. Phir jis hisse ka

- status `200` hai wo ho gaya: label rakho;
- status `0`, `429`, `500`, `502`, `503` ya `504` hai, ya jo results se gayab hai, wo agle round ke liye khula rehta hai;
- status kuch aur hai wo hamesha ke liye fail hai. Use phir kabhi mat maango.

Jab kuch khula na ho ya `rounds` rounds ho jaayein, to ruko. Do baar maangne se nuksaan nahi: courier wahi label deta hai.

**`{"labels": {ref: label, ...}, "failed": {ref: status, ...}}` return karo**, har reference dono mein se theek ek mein. Jo ant mein khula ho, uske liye aakhri try ka status do, ya `None` agar wo tab gayab tha.
