CPU C++ ya Java nahi samajhta. Wo sirf **machine code** samajhta hai, chhote number wale instructions ki lambi list. Isliye pehle aapke code ka anuvaad hona chahiye.

**C++:** ek program jise **compiler** kehte hain (hamare judge par `g++`, C++17 ke saath) aapki poori file padhta hai. Agar file C++ ke niyam maanti hai, to wo machine code likhta hai. Phir machine code chalta hai. Agar ek bhi niyam toota (chhoota `;`, galat bracket), to compiler ruk kar **compile error** chhaapta hai. Kuch nahi chalta.

**Java:** compiler `javac` aapki file ko **bytecode** me badalta hai, ek beech ki bhasha. Phir **JVM** (Java Virtual Machine) bytecode padh kar chalata hai. Hamare judge par aapki Java class ka naam `Main` hona chahiye, kyunki JVM ko `Main` se shuru karne ko kaha jaata hai.

To do pal hain: **compile** (niyam jaancho aur anuvaad karo) aur **run** (asli input ke saath kadam chalao). Alag galtiyan alag pal par dikhti hain; agle chapters unke naam batate hain.

**Judge** wo program hai jo aapka solution jaanchta hai. Submit dabane par wo aapka code compile karta hai, bahut se hidden tests par chalata hai, aur aapka output expected output se character-by-character milaata hai. Har test time limit me match ho jaaye to **Accepted** milta hai. Judge kabhi aapka code "samajhne" ke liye nahi padhta. Wo sirf dekhta hai ki aap kya chhaapte ho.
