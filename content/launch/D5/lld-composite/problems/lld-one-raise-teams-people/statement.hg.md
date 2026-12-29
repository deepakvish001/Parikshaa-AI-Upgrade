Office ke budget ki **`Person` aur `Team` classes likho**, taaki ek insaan, ek team aur teams ki team ek hi sawaalon ka jawab dein aur ek hi tarah raise lein.

`Unit` interface diya hua hai:

- `cost()`: abhi is unit ka mahine ka kharcha, rupaye mein.
- `raiseCost(percent)`: `percent` % raise se mahine ke kitne rupaye badhenge. Kuch nahi badalta.
- `canRaise(percent)`: kya ye unit ye raise le sakti hai. Kuch nahi badalta.
- `giveRaise(percent)`: jab `canRaise(percent)` false ho, to `false` deta hai aur **kisi ki pay nahi badalti**. Warna raise deta hai aur `true` return karta hai.

Tum likhoge:

- `Person(pay, most)`: kharcha `pay` hai. Raise abhi ki pay ka `percent` % jodta hai, neeche round karke. Insaan raise tab le sakta hai jab nayi pay zyada se zyada `most` ho.
- `Team(budget)`: khaali shuru hoti hai.
  - `add(unit)` kisi bhi `Unit` ko leta hai. Agar tab team ka kharcha `budget` se upar jaaye, to `false` deta hai aur unit bahar rehti hai; warna `true`.
  - Uska kharcha, aur raise se jo badhta hai, dono uski units ka jod hain. **Har insaan ka hissa uske apne liye neeche round hota hai.**
  - Team raise tab le sakti hai jab uska naya kharcha zyada se zyada `budget` ho **aur** uske andar ki har unit raise le sake. Khaali team hamesha le sakti hai.

Unit ko apni team ke baare mein kuch nahi pata, isliye wo us team ka budget kabhi nahi dekhti: andar wali team mein kuch jodna, ya sirf use raise dena, bahar wali team ko budget ke upar le ja sakta hai. Tab bahar wali team koi raise nahi le sakti.

Program ke paas apni ek `Unit` hai, `Agency`, jo apne niyam se mana karti hai. Program ek unit ko do teams mein ya team ko khud mein kabhi nahi daalta.

Python mein: `raise_cost`, `can_raise`, `give_raise`.
