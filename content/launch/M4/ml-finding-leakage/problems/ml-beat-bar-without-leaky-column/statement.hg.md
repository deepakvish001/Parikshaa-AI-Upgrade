Batao kaunse meter fail honge (1) ya nahi (0): jawab wali purani rows par seekho aur bina jawab wali nayi rows par predict karo. Kuch columns **leak** karte hain, aur tumhe nahi bataya gaya ki kaunse.

- Leaky columns jawab pata chalne ke **baad** bhare gaye the. Nayi rows mein unme jawab se bekaar cheez hai, jaise har jagah 0 ya koi purani bachi value. Kitne hain, ye bhi nahi pata.
- Baaki columns imaandaar hain: purani aur nayi rows mein ek jaisa bartav. Par koi imaandaar column akela achha nahi. Har ek thoda hi batata hai, aur unhe milkar kaam karna padta hai. Column jawab ke saath badh ya ghat sakta hai, columns ke size bahut alag hain, aur kuch mein har jagah ek hi value hai.

Saare columns wala model 100 mein 99 purani rows par sahi tha, par nayi rows par sikke se thoda hi behtar.

**`predict_new(old, answer, new)` likho.** `old` `(n, d)` shape ka float array hai, `answer` `n` zeros aur ones ka 1-D array, `new` unhi columns wala `(u, d)` shape ka float array. **`u` predictions return karo**, har ek 0 ya 1. Inputs mat badalna.

**Bar:** har test mein, uske saare cases milakar, kam se kam 100 mein 85 nayi rows sahi honi chahiye. Jo bhi tareeka wahan pahunche, manzoor hai. Hamesha ek hi jawab dene se lagbhag 50 milta hai, saare columns wale model se aksar lagbhag 60, aur sabse achhe akele imaandaar column se lagbhag 75.
