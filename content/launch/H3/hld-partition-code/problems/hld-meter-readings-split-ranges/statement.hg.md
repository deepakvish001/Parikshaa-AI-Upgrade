**Ek class `Ranges` likho jo bijli ke meter numbers ko range ke hisaab se partitions me rakhe, zyada bhare partition ko baante, aur kisi bhi number ka partition dhoondhe.**

Har partition ka ek `start` hai. Wo apne `start` se lekar right wale agle partition ke `start` se theek pehle tak ke saare numbers sambhalta hai; aakhri partition ki upar koi seema nahi. Shuru me ek hi partition hai, number 1, jiska `start` 0 hai aur jisme koi meter nahi.

Program ek `Ranges(limit)` banata hai aur teen methods call karta hai.

- `add(meter)` meter ko us partition me rakhta hai jo use sambhalta hai. Jo meter pehle se rakha hai usse kuch nahi badalta. Ek partition me `limit` meters aa sakte hain. Jab usme `limit + 1` ho jaayein, wo turant bant jaata hai:
  - Uske meters sort karo. `(limit + 1) // 2` sabse chhote wahin rehte hain, aur us partition ka number aur `start` wahi rehta hai.
  - Baaki sab uske theek right me ek naye partition me jaate hain. Isliye `limit + 1` odd ho to beech ka meter naye me jaata hai. Naye partition ka `start` uska sabse chhota meter hai, aur uska number agla khaali number hai: 2, phir 3 aur aage aise hi.

  Koi partition na toote to `None` lautao, warna tuple `(old, new, start)`: jis partition ke do hisse hue uska number, naya number aur naya `start`.
- `find(meter)` us partition ka number lautata hai jo is meter ko sambhalta hai, chahe meter rakha ho ya nahi.
- `scan(low, high)`, jahan `low <= high`, un saare partitions ke numbers left se right lautata hai jo `low` se `high` tak, dono milakar, kam se kam ek number sambhalte hain. Jin partitions ka wahan koi meter nahi, wo bhi gine jaate hain.

**Java, C++ aur JavaScript me.**

- Java aur C++: `add` ek `Split` lautata hai, jiske `from`, `to` aur `start` wahi hain jo tuple `(old, new, start)` me hain. Kuch split na hua ho to `null` (Java) ya `nullopt` (C++) lautao.
- JavaScript: `add` array `[old, new, start]` lautata hai, ya kuch split na hua ho to `null`.
- `a // b` neeche round kiya hua bhaag hai: 0 ya usse bade poore numbers ke liye Java aur C++ me `a / b`, JavaScript me `Math.floor(a / b)`.
