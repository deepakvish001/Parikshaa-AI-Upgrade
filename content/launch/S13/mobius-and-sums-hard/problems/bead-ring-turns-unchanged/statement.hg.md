Meera apni lab me ek gol table par beads ki rings rakhti hai. Length `m` ki ring me `m` jagah hoti hain, table ke chaaron taraf `0` se `m - 1` tak. Har jagah ek bead hai, aur beads ke `k` colours hain. **Pattern** har jagah ko ek colour deta hai, to length `m` ke `k^m` patterns hain.

`t` jagah ka **turn**, jahan `0 ≤ t < m`, jagah `i` ki bead ko jagah `(i + t) mod m` par le jaata hai. Turn kisi pattern ke liye **quiet** hai agar uske baad har jagah wahi colour dikhe jo pehle tha. `0` ka turn hamesha quiet hai.

Meera `1` se `n` tak har length `m` leti hai, aur us length ka har pattern. Har pattern ke liye wo likhti hai ki uske `m` turns me se kitne quiet hain.

**Uske likhe saare numbers ka sum batao, modulo `1000000007`.**

Function `quietTurns(n, k)` likho (Python aur C me: `quiet_turns`) jo ye sum lautaye.
