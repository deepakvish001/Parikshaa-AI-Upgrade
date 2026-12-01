Computer lab me Sana merge sort seekh rahi hai. Uske teacher, Iqbal sir, saboot chahte hain ki merge usne khud likha, to wo use `n` numbers ko theek isi merge sort se sort karne aur uske **jumps** ginne ko kehte hain.

Hissa `a[lo..hi]` (dono sire shaamil) sort karne ke liye:

- agar usme ek number hai (`lo >= hi`), to wo pehle se sorted hai;
- warna `mid = (lo + hi) / 2` lo, neeche round karke. `a[lo..mid]` sort karo (left half, jise odd lambai par extra number milta hai), phir `a[mid+1..hi]` sort karo (right half), phir unhe **merge** karo.

Merge do pointers use karta hai, `i` left half ki shuruaat par aur `j` right half ki shuruaat par, aur ek buffer `tmp`. Jab tak dono halves me numbers bache hain:

- agar `a[i] <= a[j]`, to left number `a[i]` aage jaata hai (yaani **tie left ko jaata hai**);
- warna right number `a[j]` aage jaata hai. Ye ek **jump** hai: ek right number aage nikal jaata hai jabki kam se kam ek left number abhi intezaar kar raha hai.

Jab ek half khaali ho jaaye, to doosre half ke baaki numbers bina kisi comparison ke copy hote hain (wahan koi jump nahi). Phir `tmp[lo..hi]` wapas `a[lo..hi]` me copy hota hai.

**Sorted numbers print karo, aur poore sort me jumps ki kul ginti.**

Ek jump 1 ginta hai, chahe wo kitne bhi left numbers ko paar kare. `30 40 10 20` me aakhri merge 10 ko 30 aur 40 dono se aage le jaata hai: ye 1 jump hai, 2 nahi. Jawab 2 jumps hai (10 aur 20), na ki wo 4 jode jo kram se bahar hain.

Ek recursive function `sortCount(a, tmp, lo, hi)` likho (Python aur C me: `sort_count`) jo `a[lo..hi]` sort kare aur uske andar ke jumps lautaye. Buffer `tmp` ek baar banao, size `n` ka, aur use har call ke saath baanto.
