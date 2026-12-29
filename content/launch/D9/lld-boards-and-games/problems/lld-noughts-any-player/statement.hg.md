**`Nearest` aur `Game` classes likho**, noughts and crosses ka game kisi bhi size ke board par, jisme koi bhi player kabhi bhi badla ja sake.

Board mein `size` rows hain, har row mein `size` cells. Cells ke number `0` se shuru hote hain, row ke baad row. `Player` interface diya hua hai. Usme ek method hai, `choose(cells)`: use saare cells ki list milti hai, khaali cell ke liye `.` aur warna us par laga mark, aur wo us cell ka number return karta hai jo use chahiye.

- `Nearest(target)` ek player hai. Wo us khaali cell ko chunta hai jiska number `target` ke sabse paas hai; do barabar paas hon to chhota number.
- `Game(size, need, marks)`: `marks` marks ki list hai, 2 se 4 tak. Baari isi kram mein aati hai, baar baar. Board khaali shuru hota hai aur kisi mark ka player nahi hota.
  - `seat(mark, player)` ke baad ye player us mark ko khelta hai, pehle wale ki jagah.
  - `step()` ek baari khelta hai aur ek word return karta hai. Jo line **pehle** sahi baithe wahi ginti hai:
    - `over`: game pehle hi khatam ho chuka hai
    - `nobody`: jis mark ki baari hai uska koi player nahi
    - `refused`: player ne bhara hua cell chuna, ya aisa number jo board par nahi hai
    - `win`: ab us mark ke `need` ya zyada cells ek bina tooti line mein hain: row, column ya kisi bhi taraf ka diagonal
    - `draw`: board bhar gaya
    - `ok`: game chalta rahega
  - `turn()` wo mark return karta hai jiski baari hai, ya `-` jab game khatam ho.
  - `winner()` jeetne wala mark return karta hai, ya `-`.
  - `rows()` board ko `size` texts ki list mein deta hai, sabse upar ki row pehle.

`nobody` aur `refused` ke baad kuch nahi badalta, aur baari usi mark ki rehti hai. Ek step ek player se ek hi baar poochta hai; `over` aur `nobody` mein kisi se nahi.

Program ke paas apne players bhi hain. Unme se ek apni mili hui list par likh deta hai. Board ko iska pata nahi chalna chahiye. Kai games saath saath chal sakte hain.
