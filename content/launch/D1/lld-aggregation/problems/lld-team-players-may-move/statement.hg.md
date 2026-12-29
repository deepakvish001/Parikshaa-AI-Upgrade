**`Player` aur `Team` classes likho**, taaki player ek waqt mein zyada se zyada ek team mein ho aur doosri team mein ja sake.

`Player(name)` bina team aur `0` goals se shuru hota hai:

- `name()` naam deta hai.
- `score(n)` `n` goals jodta hai. Bina team wala player bhi score kar sakta hai.
- `goals()` player ke ab tak ke saare goals deta hai, chahe kisi bhi team mein kiye hon.
- `team()` wo `Team` object deta hai jisme player abhi hai, ya null (Python mein `None`).

`Team(name, places)` khaali shuru hoti hai aur `places` players rakh sakti hai:

- `name()` naam deta hai.
- `sign(player)` player ko team mein leta hai aur true deta hai. Jo player doosri team mein hai wo us team ko chhod deta hai. Player pehle se isi team mein ho, ya ye team bhari ho, to false deta hai aur **kuch nahi badalta**: player jahan hai wahin rehta hai.
- `release(player)` player ko jaane deta hai, phir uski koi team nahi, aur true deta hai. Player is team mein na ho to false.
- `players()` naam sign hone ke kram mein deta hai, nayi list mein. Program mili hui list ko khaali kar deta hai.
- `goals()` un players ke `goals()` ka jod deta hai jo **abhi** team mein hain.
- `disband()` saare players ko jaane deta hai. Wo bina team ke rehte hain.

Tum apne methods bhi jod sakte ho.
