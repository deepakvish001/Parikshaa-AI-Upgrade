**Ek class `Suggestions` likho jo pehle se bani lists ki madad se, ab tak type kiye hue letters ke liye sabse zyada maange gaye lokgeet dikhaye.**

Program ek `Suggestions(k, keep, period, spellings)` banata hai. `spellings` ek dict hai: har phrase, aur uski saari spellings ki list (phrase khud bhi unme se ek hai). Ek spelling sirf ek phrase ki hoti hai. Methods ko sirf jaane hue naam milte hain: `searched` ko inme se koi bhi spelling, `block` aur `unblock` ko hamesha khud phrase. `now` seconds me samay hai aur kabhi peeche nahi jaata.

- `searched(now, spelling)`: kisi ne is spelling se search kiya. Uske **phrase** ki ginti 1 badhti hai.
- `block(phrase)` aur `unblock(phrase)`: ab se phrase blocked hai, ya ab blocked nahi raha. Jo phrase pehle se blocked hai use phir block karne se, ya jo blocked nahi hai use unblock karne se, kuch nahi badalta.
- `build(now)`: saari lists phir se banata hai.
- `suggest(prefix)`: phrases ki list lautata hai.

**Ginti ghatti hai.** Samay periods me banta hua hai; `now` ka period number `now // period` hai. Har naye period ke shuru me har ginti aadhi hoti hai aur neeche round hoti hai, chahe koi search na kare. Yaani teen naye periods ke baad 9 ki ginti 4, phir 2, phir 1 ho jaati hai.

**`build` kya banata hai.** Har prefix ke liye best `keep` phrases ki list. Isme wahi phrase aata hai

- jiski kam se kam ek spelling us prefix se shuru hoti ho (poori spelling bhi apna prefix hai),
- jiski ginti `now` par 1 ya zyada ho, aur
- jo us pal blocked na ho.

Badi ginti pehle aati hai; ginti barabar ho, to phrases alphabetical order me aate hain. Ek phrase list me ek hi baar aata hai, chahe uski kitni bhi spellings match karti hon.

**`suggest` kya lautata hai.** Is prefix ke liye aakhri `build` ki list lo, jo phrase **abhi** blocked hai use chhod do, aur bache hue me se pehle `k` lautao, ya kam hon to utne hi. Ab tak koi `build` na hua ho ya aisi list na ho, to `[]` lautao.

Yaani search, ginti ka ghatna aur `unblock`, inka asar agle `build` se pehle kisi list par nahi padta, par `block` turant kaam karta hai. Blocked phrase search ho, to wo bhi gina jaata hai.

**Java, C++ aur JavaScript me.**

- `spellings` Java me `Map<String, List<String>>` hai, C++ me `map<string, vector<string>>`, aur JavaScript me ek `Map`, jisme har phrase se ek array milta hai.
- `suggest` Java me `List<String>`, C++ me `vector<string>` aur JavaScript me array lautata hai. Jahan statement me `[]` hai, wahan khaali list lautao.
- JavaScript: phrases ko `<` se milao, `localeCompare` se nahi: wo `-` ko alag kram me rakhta hai.
- `a // b` neeche round kiya hua bhaag hai: 0 ya usse bade poore numbers ke liye Java aur C++ me `a / b`, JavaScript me `Math.floor(a / b)`.
