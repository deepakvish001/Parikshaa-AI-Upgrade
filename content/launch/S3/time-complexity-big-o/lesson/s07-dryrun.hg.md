Chalo hal kiye udaharan 2 ka triangle loop dekhte hain, itna chhota ki haath se follow ho sake: n = 5, bahar ka `i` 0 se 4 tak jaata hai aur andar ka `j`, `i` se 4 tak. Har frame bahar ke loop ke ek poore chakkar ke baad ki state dikhata hai, ab tak chhapi lines ke saath.

i = 0 par andar ka loop 5 baar chalta hai, i = 1 par 4 baar, aur aise hi 1 tak. To `count` jaata hai 5, 9, 12, 14, 15. Kul 5 + 4 + 3 + 2 + 1 = 15 hai, jo n(n + 1)/2 = 5 · 6 / 2 hai.

Dhyan do ki andar ka loop har baar chhota hota hai, par kul phir bhi n² ka lagbhag aadha hai. n² ka aadha phir bhi O(n²) hai: niyam 1 aadhe ko hata deta hai.
