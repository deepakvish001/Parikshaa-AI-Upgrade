Chalo Meena ki tray `2 0 1 2 1 0 0` par three-colour partition haath se chalate hain. Program har kadam ki 1 line print karta hai: `mid` par value, move, aur uske baad ki tray.

| kadam | low | mid | high | a[mid] | move | baad ki tray |
|---|---|---|---|---|---|---|
| 1 | 0 | 0 | 6 | 2 | swap with high, high-- | 0 0 1 2 1 0 2 |
| 2 | 0 | 0 | 5 | 0 | swap with low, low++ mid++ | 0 0 1 2 1 0 2 |
| 3 | 1 | 1 | 5 | 0 | swap with low, low++ mid++ | 0 0 1 2 1 0 2 |
| 4 | 2 | 2 | 5 | 1 | mid++ | 0 0 1 2 1 0 2 |
| 5 | 2 | 3 | 5 | 2 | swap with high, high-- | 0 0 1 0 1 2 2 |
| 6 | 2 | 3 | 4 | 0 | swap with low, low++ mid++ | 0 0 0 1 1 2 2 |
| 7 | 3 | 4 | 4 | 1 | mid++ | 0 0 0 1 1 2 2 |

Kadam 7 ke baad `mid` 5 hai aur `high` 4, to loop ruk jaata hai: 7 bangles ke liye 7 kadam.

Kadam 1 aur 2 dekho. `high` ke saath swap ke baad `mid` index 0 par hi rukta hai, to end se aaya 0 kadam 2 me jaancha jaata hai. Kadam 5 bhi yahi case hai. Agar aise swaps ke baad `mid` aage badhta, to tray `0 0 1 0 1 2 2` par khatam hoti, ek 0 beech me phansa hua. Kadam 2 aur 3 ek cell ko khud se swap karte hain, kyunki `low` aur `mid` barabar hain. Isme koi nuksaan nahi.

Player me halke cells wo hisse hain jo final ho chuke. Play dabane se pehle "move" column dhak do aur khud bharo.
