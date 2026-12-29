2 rows aur 3 columns wali sliding puzzle ko solve karne ke kam se kam slides nikaalo. Usme `1` se `5` tak ke tiles aur ek khaali khaana hai, jise `0` likhte hain.

Ek **slide** me khaali khaane ke bagal wala tile (upar, neeche, left ya right) usme khisak jaata hai. Uska purana khaana khaali ho jaata hai.

Target ye hai:

```
1 2 3
4 5 0
```

**Is arrangement tak pahunchne ke liye kam se kam slides batao.** Agar kitni bhi slides se wahan na pahuncha ja sake, to jawab `-1` hai.

Function `fewestSlides(board)` likho (Python aur C me: `fewest_slides`). `board` me 6 numbers hain: upar wali row left se right, phir neeche wali row.
