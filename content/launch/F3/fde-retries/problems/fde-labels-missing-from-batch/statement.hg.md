Ek mitti ke bartan ki dukaan apne labels group mein chhapti hai: courier ko ek call mein kai maangti hai. Aaj subah call ne `200` kaha, program ne "done" bola, aur mez par chaalis parcel the, label gyarah. Achhe jawab ke andar zyada hisse fail hue the. Button phir dabane par chaalison dobara maange gaye.

**`get_labels(courier, refs, size, rounds)` likho.** `refs` dukaan ki sheet se parcel references ki list hai; ek reference usme do baar ho sakta hai, par chahiye ek hi baar. `courier.labels(group)` zyada se zyada `size` references ki list ke liye ek call bhejta hai aur ye lautata hai:

- `{"status": 200, "results": [...]}`, har hisse ke liye ek dict: `{"ref": "P7", "status": 200, "label": "L-P7"}` ya `{"ref": "P8", "status": 503}`. Results **kisi bhi kram mein** aate hain, aur koi hissa unme se **gayab** ho sakta hai.
- ya sirf `{"status": 503}`: tab poori call fail hui, aur group ke har reference ka yahi status hai.

Rounds mein kaam karo. Ek round mein saare references lo jo abhi khule hain, sheet ke kram mein, unhe `size` ke groups mein kaato (aakhri chhota ho sakta hai) aur groups isi kram mein bhejo. Uske baad:

- jis hisse ka status `200` hai wo ho gaya: uska label rakho;
- jis hisse ka status `0`, `429`, `500`, `502`, `503` ya `504` hai, ya jo results se gayab hai, wo agle round ke liye khula rehta hai;
- kisi aur status wala hissa hamesha ke liye fail hai. Use phir kabhi mat maango.

Jab kuch khula na ho ya `rounds` rounds ho jaayein, to ruko. `{"labels": {ref: label, ...}, "failed": {ref: status, ...}}` return karo. Har reference dono mein se theek ek mein hai. Jo ant mein abhi bhi khula ho, uske liye aakhri try ka status do, ya `None` agar wo tab gayab tha.

Label do baar maangne se nuksaan nahi: ek hi reference par courier wahi label deta hai.
