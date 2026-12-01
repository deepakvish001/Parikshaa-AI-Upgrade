Bengaluru ke ek mall ke food court me ek cleaning robot kaam karta hai. Tables n rows aur m columns me lagi hain, aur har table ka ek token number hai. Robot top-left table se shuru karta hai. Wo left column me **neeche** jaata hai, phir bottom row me **right**, phir right column me **upar**, phir top row me **left**. Phir wo ek ring andar aata hai aur yahi karta hai, jab tak har table saaf na ho jaaye. **Token numbers us kram me print karo jisme robot tables saaf karta hai.**

Pehli line me `n` aur `m` hain (1 ≤ n, m ≤ 300). Phir `n` lines aati hain, har ek me `m` numbers, har number 1 se 10^6 tak. Saare n·m numbers 1 line me print karo, beech me 1 space.

Ye anticlockwise spiral hai. 4 boundaries rakho aur sides ka kram badlo. Akeli row ya akele column wale grids par nazar rakho: koi table do baar saaf nahi honi chahiye.

3 × 4 grid `12 15 21 30` / `7 44 9 18` / `5 26 33 40` ke liye robot neeche `12 7 5`, right `26 33 40`, upar `18 30` aur left `21 15` jaata hai. Phir andar ki tables `44 9` saaf karta hai. `12 7 5 26 33 40 18 30 21 15 44 9` print karo. Row by row 1 se 12 tak numbered 4 × 3 grid ke liye `1 4 7 10 11 12 9 6 3 2 5 8` print karo.
