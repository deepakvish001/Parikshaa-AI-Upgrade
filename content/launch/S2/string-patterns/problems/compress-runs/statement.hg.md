Rehana Varanasi me Banarasi sarees bunti hai. Saree ka border dhaagon ki ek lambi pankti hai, aur wo har dhaage ka rang ek small letter se likhti hai: gehre laal ke liye `d`, sone ke liye `f`, chaandi ke liye `s`, aur aise hi. Border ka pattern `ddddffs` jaisa dikhta hai.

Uski pattern book me jagah kam hai, isliye wo har pattern **compressed** roop me likhti hai. Ek doosre ke paas wale same letter ka har **run** letter aur uske baad **kitni baar** wo dohraata hai, ban jaata hai: `ddddffs` `d4f2s1` ban jaata hai. Baarah `d` ka run `d12` banta hai, dono digits ke saath.

Tumhe `t` patterns milte hain. **Har pattern ke liye uska compressed roop print karo.**

Function `compress(s)` likho. Ise ek pattern milta hai aur ye compressed string lautata hai. Iske aas-paas ka program patterns padhta hai aur jo tumhara function lautata hai wo print karta hai.

Length 1 ka run bhi apni ginti ke saath likha jaata hai: `w` `w1` ban jaata hai. Isliye compressed roop pattern se **lamba** bhi ho sakta hai. Ek hi letter ek se zyada runs me aa sakta hai, jaise `hhhyhh` me `h`, aur har run alag likha jaata hai: `h3y1h2`.
