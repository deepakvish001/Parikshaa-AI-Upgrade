Mess counter par ek tray hai jisme 2 rows aur 3 columns, yaani 6 khaane hain. Usme `1` se `5` tak number wale paanch coupon aur ek khaali khaana hai, jise `0` likhte hain.

Ek **slide** me khaali khaane ke bagal wala coupon (upar, neeche, left ya right) usme khisak jaata hai. Uska purana khaana khaali ho jaata hai.

Cook chahta hai ki tray aisi dikhe:

```
1 2 3
4 5 0
```

**Is arrangement tak pahunchne ke liye kam se kam slides batao.** Agar kitni bhi slides se wahan na pahuncha ja sake, to jawab `-1` hai.

Function `fewestSlides(board)` likho (Python aur C me: `fewest_slides`). `board` me 6 numbers hain: upar wali row left se right, phir neeche wali row.
