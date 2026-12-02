Stress loop tumhe ek failing test deta hai. Wo test jitna chhota, utna keemti. 3 numbers wala test 1 minute me haath se trace ho jaata hai. 9 numbers wale test me bahut zyaada time lagta hai, aur trace karte waqt galti bhi ho sakti hai.

**2 kadam me chhota karo.**

1. **Pehle chhoti ranges.** Generator ko n 1 se 6 aur values -9 se 9, ya -1 se 1 tak se shuru karo. Chhoti values repeats aur ties ko majboor karti hain, to jis bug ko barabar values chahiye wo jaldi dikhta hai.
2. **Phir n chhota karo.** Agar pehle failure me n bada hai, to loop ko sirf n = 1 ke saath dobara chalao, phir sirf n = 2, phir n = 3, aur aise hi aage. Pehla n jo fail ho, wo tumhe is tarah ka sabse chhota test deta hai.

Tum 1 failing test ko haath se bhi chhota kar sakte ho: 1 number hatao, dono programs dobara chalao, aur agar wo ab bhi fail ho to chhota input rakho. Tab tak dohraao jab tak koi akeli deletion failure na bachaaye. (Ye tabhi karo jab deletion ke baad bhi input valid rahe.)

**Hal kiya udaharan 2: chhota karna.** Task: aise pairs i < j gino jinme `a[i] + a[j] == k`. Tez idea array sort karta hai aur 2 pointers andar ki taraf chalata hai. Jab sum k ke barabar ho, wo 1 pair ginta hai aur dono pointers hilaata hai. Jab saari values alag hon tab ye sahi hai, aur repeats ke saath galat. Chaudi ranges, n 10 tak aur values -20 se 20, ke saath pehle mismatch me n = 9 hai: `19 -20 12 -8 7 -15 7 6 -18` aur k = -1, brute 3, tez 2. Ye asli hai, par kyun hua ye dekhne me waqt lagega. Chhota karne wala hissa values -1 se 1 ke saath n = 1, 2, 3, ... chalata hai aur n = 3 par rukta hai: `0 -1 0` aur k = -1. Ab bug saaf hai: 2 zeros -1 ke saath 2 pairs banate hain, aur tez idea pehle ke baad dono pointers hila deta hai aur doosra kabhi nahi dekhta.

**Failing test padhna.** 4 sawaal poochho, isi order me:

1. **Haath se sahi jawab kya hai?** Khud nikaalo. Agar brute tumse sahmat nahi, to bug brute me hai ya statement ki tumhari samajh me. Aisa bhi hota hai.
2. **Tez solution ne kya print kiya?** 2 numbers saath-saath likho.
3. **Wo kahan alag hote hain?** Is 1 input ke liye har kadam par tez solution ki state print karo (`cur` aur `best`, ya `l` aur `r`), ya S3 wale debugger me step karo. Pehla kadam jahan state galat ho, wahi bug hai.
4. **Fix ke baad, dobara chalao.** Pehle same seed, jo ab pass hona chahiye. Phir bahut saare naye seeds. Phir chhota test apni haath wali list me jodo, kyunki usi tarah ka bug laut kar aana pasand karta hai.

> **Note:** Jab loop koi test print kare, use turant `fail1.txt` jaisi file me copy kar lo. Phir code theek karte waqt tum loop ka intezaar kiye bina `./fast < fail1.txt` chala sakte ho.
