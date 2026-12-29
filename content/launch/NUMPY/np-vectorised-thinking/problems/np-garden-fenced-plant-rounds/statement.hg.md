**`grow(field, weeks)` likho.** `field` `r` rows aur `c` columns ka integer array hai: `0` mitti (`.`), `1` paudha (`#`), `2` pathar (`X`). `weeks` hafton ke baad ka array return karo.

Grid pillar ke charon taraf lipta hai: aakhri column pehle ko chhoota hai; upar aur neeche ki rows **nahi** chhooti. Cell ke padosi aas paas ke 8 cells hain (upar aur neeche ki rows me kam). Har hafte **saare cells ek hi pal me** badalte hain:

- mitti me paudha ugta hai agar theek 3 padosiyon me paudhe hon;
- paudha rehta hai agar 2, 3 ya 4 padosiyon me paudhe hon, warna cell mitti ban jaata hai;
- pathar pathar rehta hai aur paudha nahi gina jaata.

Hafton aur directions par loop chala sakte ho, cells par nahi.
