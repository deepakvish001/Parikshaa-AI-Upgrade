First true aur last true ke saath repeats wale sawaal chhote ho jaate hain. Size n ke sorted array a ke liye:

| sawaal | search | result |
|---|---|---|
| x ki pehli copy | `a[i] >= x` ka first true | `first`; x tabhi hai jab `first < n` aur `a[first] == x` |
| x ki aakhri copy | `a[i] <= x` ka last true | `last`; x tabhi hai jab `last >= 0` aur `a[last] == x` |
| x ki ginti | dono | `last - first + 1`, jo x gayab hone par 0 hai |
| `[L, R]` me ginti | `a[i] >= L` ka first true, `a[i] <= R` ka last true | `to - from + 1`, kuch fit na ho to phir 0 |
| x ka insertion point | `a[i] >= x` ka first true | `first`, 0 se n tak |

**Gayab x ke liye ginti bina special case ke 0 kyun hai?** Agar x gayab hai, to har value ya to x se chhoti hai ya badi. Tab `first` x se badi pehli value ka index hai, aur `last` uske theek pehle wala index. To `last = first - 1`, aur ginti 0 hai. Har formula jo tum likho, uske liye aisa check dimaag me karo.

C++ me ye built in hain. `lower_bound` `a[i] >= x` ka first true hai. `upper_bound` `a[i] > x` ka first true hai, to `upper_bound - 1` `a[i] <= x` ka last true hai. `equal_range` dono ek saath lautata hai. Java me repeats ke liye inme se kuch nahi: `Arrays.binarySearch` koi bhi copy lautata hai. Java me tum 2 loops likhte ho, aur template ungliyon me baith jaaye to ye koi extra kaam nahi.

**Hal kiya udaharan 1** Pune ki ek bakery ki order list use karta hai: khulne ke baad ka wo minute jab har cake order aaya, 15 orders, sorted, repeats ke saath: `4 9 9 15 15 15 15 22 30 30 41 47 47 47 58`. Ye `firstTrue` aur `lastTrue` ek baar likhta hai, aise functions ki tarah jo sawaal ko lambda ki tarah lete hain, aur 8 minutes aur 4 windows ka jawab deta hai.

- Minute 15: first 3, last 6, count 4.
- Minute 20 par koi order nahi: ginti 0 hai, aur 20 index 7 par jaata.
- Minute 60 har order ke baad hai: ginti 0 hai aur ye index 15 par jaata, jo n hai.
- Minute 16 se 21 tak ki window me 0 orders hain, kyunki `from` 7 hai aur `to` 6.

C++ version har jawab ko `lower_bound`, `upper_bound` aur `partition_point` se check karta hai, aur Java version ek seedhe scan se. Dono `second method agrees: yes` print karte hain.
