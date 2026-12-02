Hostel ka gate ek log rakhta hai. Har entry ek gate number g aur ek card number c hai: card c wala student gate g se guzra. Warden ko log se 3 numbers chahiye.

**Alag (gate, card) pairs ki ginti, us pehli entry ki position jiska pair pehle aa chuka ho (koi na ho to 0), aur kisi bhi 1 pair ki sabse zyaada entries print karo.**

Input me pehli line par n hai, phir n lines, har ek me 2 numbers g aur c. 1 ≤ n ≤ 10^5, 1 ≤ g ≤ 10^6, 0 ≤ c ≤ 10^12. Entries 1 se numbered hain. 3 numbers 1 line par, spaces se alag, print karo.

Log (3, 40), (7, 12), (3, 40), (7, 21), (3, 40) ke liye jawab 3 3 3 hai: 3 alag pairs, entry 3 entry 1 ko dohraati hai, aur (3, 40) ki 3 entries hain. (1, 23), (12, 3), (2, 22) ke liye jawab 3 0 1 hai: ye 3 alag pairs hain, bhale hi 1 aur 23 saath likhe 12 aur 3 saath likhe jaise dikhte hain.

Is chapter ke steps use karo. Har pair ko aisi 1 key me badlo jo koi doosra pair share na kare, aur sabse badi key likh kar check karo ki wo 64 bits me aati hai. Cards 10^12 tak jaate hain, to wo `int` me nahi aate, aur 10^12 ka W 1 chhota padta hai, kyunki card khud 10^12 ho sakta hai. Keys ko is lesson ke `SafeHash` wale `unordered_map` me gino aur pehle `reserve` bulao. Tests me aise pairs hain jo `g + c`, `g * 1000000 + c`, bina separator ke text aur `g * 1000000000000 + c` ke neeche takraate hain. Starter input padhta hai aur 0 0 0 print karta hai; loop bharo.
