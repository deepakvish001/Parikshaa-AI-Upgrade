Chalo pair ginti haath se chalaate hain. Agra ki ek mithai ki dukaan 2 boxes 1 gift bag me pack karti hai, aur bag ka wazan theek T = 10 hona chahiye, 100 g ki units me. Boxes ka wazan `4 6 5 1 5 9 5` hai. **Kitne i < j pairs theek 10 banate hain?**

Har row 1 kadam hai: pehle `need = 10 - x` dhoondho, phir x daalo.

| i | x | need | found | pairs | kadam ke baad map |
|---|---|---|---|---|---|
| 0 | 4 | 6 | 0 | 0 | 4:1 |
| 1 | 6 | 4 | 1 | 1 | 4:1 6:1 |
| 2 | 5 | 5 | 0 | 1 | 4:1 6:1 5:1 |
| 3 | 1 | 9 | 0 | 1 | 4:1 6:1 5:1 1:1 |
| 4 | 5 | 5 | 1 | 2 | 4:1 6:1 5:2 1:1 |
| 5 | 9 | 1 | 1 | 3 | 4:1 6:1 5:2 1:1 9:1 |
| 6 | 5 | 5 | 2 | 5 | 4:1 6:1 5:3 1:1 9:1 |

Kadam 2 sabse zaroori pal hai. x = 5 ko ek aur 5 chahiye, aur map me abhi koi nahi, kyunki ye box lookup ke baad hi daala jaata hai. Pehle daalte to box khud ko hi paata aur ek nakli pair ginta.

Kadam 6 par teesra 5 ek saath 2 pichhle 5s paata hai: pairs (2, 6) aur (4, 6). 5 pairs hain (0, 1), (2, 4), (3, 5), (2, 6) aur (4, 6). Har ek apne right end par, ek baar gina gaya.

Brute force saare 21 pairs jaanchta. Map ko 7 lookups chahiye the. n = 2·10^5 par yahi 2·10^10 checks aur 2·10^5 lookups ka fark hai.

Player me map layer har kadam ke baad har wazan aur uski ginti dikhati hai. Play dabaane se pehle found aur pairs columns dhak do aur khud bharo.
