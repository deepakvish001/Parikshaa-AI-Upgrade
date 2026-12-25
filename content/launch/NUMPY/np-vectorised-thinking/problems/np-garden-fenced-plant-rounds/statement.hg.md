Ek gol tower garden `r` rows aur `c` columns ka grid hai jo pillar ke charon taraf lipta hai: aakhri column pehle column ko chhoota hai. Upar aur neeche ki rows **nahi** chhooti. Har cell mein paudha `#`, khaali mitti `.` ya pathar `X` hai.

Cell ke padosi uske aas paas ke 8 cells hain (upar aur neeche ki rows mein kam). Har hafte **saare cells ek hi pal mein** badalte hain:

- mitti mein paudha ugta hai agar theek 3 padosiyon mein paudhe hon;
- paudha rehta hai agar 2, 3 ya 4 padosiyon mein paudhe hon, warna cell mitti ban jaata hai;
- pathar pathar rehta hai aur paudha nahi gina jaata.

**`grow(field, weeks)` likho.** `field` integer array hai: `0` mitti, `1` paudha, `2` pathar. `weeks` hafton ke baad ka array return karo. Hafton aur directions par loop chala sakte ho, cells par nahi.
