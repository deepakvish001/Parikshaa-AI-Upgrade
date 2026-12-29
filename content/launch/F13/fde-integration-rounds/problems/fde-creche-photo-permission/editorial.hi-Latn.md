## Idea

Is brief me do sawaal hain, aur dono ko alag cheez chahiye. "Kya hum **abhi** chhaap sakte hain?" ko ek yes ya no chahiye. "Kisne kya kaha, aur kab?" ko poora itihaas chahiye. Agar aap sirf `photoAllowed: true` rakhoge, to doosre sawaal ka jawab kabhi nahi milega. Isliye **har jawab ko entry ki tarah rakho, aur aaj ki haalat entries se nikalo**.

## Kadam-dar-kadam

**1. Rule ek hi function me.**

```js
const last = readBook().findLast((e) => e.child === child && e.purpose === purpose);
```

Phir chaar case hain: koi entry nahi, no, purane text ka yes, yes. Chaar alag words zaroori hain, kyunki Mrs Deshpande har ek par alag kaam karti hain: "never asked" matlab kaagaz bhejo, "said no" matlab kal phir mat poochho.

**2. Printer ki list wahi function use karti hai.** Kitaab ke alag-alag bachche nikalo, aur unhe rakho jinke liye function `may` kehta hai. List ka apna rule hota to ek din dono alag bolte, aur usi din photo chhap jaati.

**3. Yes aur no ek jaise nahi.** Maanne ke liye parent ne abhi ka text padha hona chahiye. Mana karne ke liye kuch nahi chahiye. Jo system purane form number ki wajah se no ko lauta de, wo wahi nuksaan karta hai jise rokne ke liye bana tha.

**4. Kisi ne poochha nahi, matlab no.** Khaali case apne aap surakshit taraf girna chahiye, kisi aisi jaanch se nahi jise koi bhool sakta hai.

## Aam galtiyan

- `book.some((e) => e.answer === "yes")`: jis bachche ka kabhi bhi yes tha, wo list me bana rehta hai. Yahi to Ira ka case tha.
- Version sirf andar aate waqt dekhna. Text baad me badalta hai, aur tab kal ka yes un words ka yes ban jaata hai jo parent ko kisi ne dikhaye hi nahi.
- Dono jawabon par version ki ek hi jaanch.

## Ant me kya bolna hai

Poochho ki jab dono parents alag-alag bolein to kya ho. Hamara rule, aakhri jawab gina jaaye, simple hai, par ye faisla customer ka hai, hamara nahi. Sambhal kar chalne wala creche shayad kahe "ek no kaafi hai".

[[code-tabs]]
