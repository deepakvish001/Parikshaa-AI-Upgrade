Hal kiye udaharan 1 se 3 formula, prefix family aur balance wale sections me hain. 4th us bug ke baare me hai jo sahi dikhne wale sabse zyada solutions ko fail karta hai: **overflow**.

C++ aur Java me `int` 2^31 - 1 tak ki values rakhta hai, yaani 2 · 10^9 se thoda upar. Contest me values aksar 10^9 jitni badi hoti hain. To aisi 3 values hi limit paar kar deti hain. Aisi 10^5 values ka prefix sum 10^14 tak pahunch sakta hai.

**Hal kiya udaharan 4** 5 values padhta hai, jinme zyaadatar 10^9 hain, aur 3 queries. Ye 2 prefix arrays saath-saath rakhta hai: ek 32-bit wala (bug) aur ek 64-bit wala (ilaaj).

| Query | Sahi jod | 32-bit jawab | 64-bit jawab |
|---|---|---|---|
| 1 3 | 2999999999 | -1294967297 | 2999999999 |
| 2 5 | 3000000006 | -1294967290 | 3000000006 |
| 4 4 | 7 | 7 | 7 |

Aakhri row dekho. Chhoti range ke liye 32-bit jawab sahi hai, kyunki wrap hui values ghataav me kat jaati hain. Isi liye bug wala solution samples pass karke hidden test par fail ho sakta hai. Kuch jawab theek dikhne bhar se 32-bit prefix par bharosa mat karo.

Ilaaj 1 shabd ka hai: C++ me `long long`, Java me `long`. Prefix array 64-bit ka banao, tab bhi jab har input value `int` me aa jaaye. 64-bit number lagbhag 9.2 · 10^18 tak ki values rakhta hai, yahan ke kisi bhi jod se bahut upar.

> **Note:** C++ me `int` overflow undefined behaviour hai: compiler kuch bhi kar sakta hai. Neeche ka program `unsigned` ke through jod kar wrap ko surakshit dikhata hai. Java me `int` hamesha chupchaap wrap hota hai, koi error nahi.
