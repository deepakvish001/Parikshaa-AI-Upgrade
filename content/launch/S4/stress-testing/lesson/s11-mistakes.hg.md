**"Mera brute tez code hi hai, bas chaalaak hissa hata diya."** Agar brute tez code ke saath koi loop, helper ya padhne ka kadam share karta hai, to wo uske bugs bhi share karta hai, aur dono galat jawab par sahmat ho jaate hain. Brute statement se likho, sabse saade loops ke saath.

**"Generator koi bhi input bana sakta hai."** Ise sirf valid input banana chahiye. Sorted jab statement sorted kahe, distinct jab distinct kahe, k ≤ n, aur tree jo sach me tree ho. Udaharan 3 ne ek mismatch dikhaya jo generator ki galti tha.

**"Bade random tests zyaada bugs dhoondhte hain."** Bade tests har second kam baar bug dhoondhte hain aur aisa test dete hain jo tum padh nahi sakte. Chhota shuru karo: n 6 tak, values lagbhag 9 tak. Ranges tabhi badhao jab 10^4 chhote tests kuch na dhoondhein.

**"Chhoti values hamesha kaafi hain."** Nahi, 2 cases me. 0 se 9 tak ki values kabhi negatives test nahi karti, jaise udaharan 1 ke "Pehle andaaza lagao" hisse ne dikhaya. Aur chhoti values kabhi overflow nahi hoti. Aisi chhoti ranges chuno jinme khatarnaak values phir bhi hon: negative, 0, barabar, aur sabse badi limits par 1 run.

**Seed loop ke andar set hai.** Loop ke andar likha `mt19937 rng(5);` ya `new Random(5)` har round same test banata hai, aur 1000 "tests" asal me 1 hain. Generator ek baar, loop se pehle banao, ya loop number ko seed banao.

**Seed print nahi kiya.** Clock se seed theek hai, par agar tum use print nahi karte, to run ke baad failing test chala jaata hai. Seed ya input hamesha print karo.

**Recompile bhool gaye.** Tum `fast.cpp` theek karte ho, `stress.sh` chalate ho, aur wo usi tarah fail hota hai, kyunki purani binary chali. Upar wali script isi wajah se pehle compile karti hai.

**"1000 tests pass ho gaye, to ye sahi hai."** Jo stress test kuch na dhoondhe wo proof nahi hai. Wo sirf itna kehta hai ki bug, agar hai, chhote inputs par kam hota hai. Khaas kar greedy ideas sirf aise pattern par fail ho sakte hain jo tumhara generator kabhi nahi banata. Stress tests ko is kaaran ke saath use karo ki idea sahi kyun hai.

**Tez code me chhoote debug prints.** `cerr << cur` jaisi line nuksaan nahi karti, par `cout << cur` output badal deti hai, aur tab loop har test par mismatch bataata hai. Debug lines `cerr` ya `System.err` par print karo.
