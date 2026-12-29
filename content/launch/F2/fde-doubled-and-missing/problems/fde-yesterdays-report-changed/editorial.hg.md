## Samasya

**Wo plazas aur din dhoondo jinki mail hui report aaj ki usi report se alag hai, dono taraf ke numbers ke saath.**

## Samasya samjho

Yahan 2 ghadiyan hain. `crossed_at` batata hai ki van kab guzri, `recv_at` batata hai ki aapko kab pata chala. Subah 6 baje jitna pata tha, mail wali report uske liye sahi thi. Isliye kaam ye hai ki phir se sirf utna hi jaano jitna tab jaante the.

> **Note:** Imran ko yahi jawab chahiye. Na kisi ne jhooth bola, na kuch badla; data badhta gaya, aur aap dikha sakte ho ki kahan.

## Hal tak pahuncho

b2 ko lo: version 1 kehta hai 10 March, 23:58, aur wo turant aaya. Version 2 kehta hai 11 March, 00:03, aur wo 13 March ko aaya. **Kyun ye example?** Ek correction 2 din badal deta hai, aur mail hote waqt dono me se koi report galat nahi thi.

10 March ki report ki cut 11 March, 06:00 hai. Usse pehle sirf version 1 hai, isliye b2 10 tareekh me gini gayi. 11 March ki report ki cut 12 March, 06:00 hai. Tab bhi sabse naya pata version 1 hi hai, aur wo 11 tareekh ka nahi: nahi gini gayi. Ab sach version 2 hai: b2 10 se nikal kar 11 me chali gayi.

Agar pehle aakhri version chuno aur ghadi baad me dekho, to version 2 dono dinon ke liye late hai, aur b2 us report se gayab ho jaati hai jisme wo sach me thi.

## Code likho

`then_known` pehle din ki cut lagata hai, phir rank karta hai. `now_known` sab kuch rank karta hai. `VOID` ranking ke baad filter hota hai, kyunki cancel wale version ko pehle purane se jeetna chahiye. Zeros ke saath `UNION ALL` full join ki jagah leta hai.

[[code-tabs]]

## Jaancho aur seekho

Theek 06:00:00 par aayi row, wo plaza jiska poora din late aaya, aur version 1 se pehle aaya version 2 check karo. **Time complexity:** pehli query `d` dinon me se har ek ke liye `n` rows dekhti hai, `O(d · n log n)`. Badi table ke liye doosri query lo, `evt_id` par index ke saath.
