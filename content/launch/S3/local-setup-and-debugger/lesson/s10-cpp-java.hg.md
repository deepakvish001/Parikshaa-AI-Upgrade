**C++:**

- Local jaanch wala build: `g++ -std=c++17 -O2 -Wall -Wextra -fsanitize=address,undefined -D_GLIBCXX_DEBUG a.cpp`. Reports me line numbers ke liye `-g` jodo.
- Sanitizer wala build dheema hai: use sirf local jaanch ke liye lo. Judge `-O2` se build karta hai, aur aapki speed usi par naapi jaati hai.
- Galat index, bina set kiye variables aur signed overflow undefined behaviour hain: koi exception nahi, aur shayad aapki machine par sahi jawab bhi. Sirf flags unhe zor se bulwaate hain.

**Java:**

- Local run: `javac Main.java && java -ea Main < in.txt`.
- `assert` sirf `-ea` ke saath chalta hai; uske bina har `assert` line chhod di jaati hai. Judge `-ea` ke bina chalata hai, to `assert` ek local guard hai, logic ka hissa kabhi nahi.
- Galat index line number ke saath exception phenkta hai; bina set kiya variable compile nahi hota. Overflow chupchap rehta hai.
- IntelliJ ka debugger seedha kaam karta hai: na flags, na config file.

**Wapas Parikshaa me.** Jab local tests pass ho jaayein, poori file, imports samet, problem page ke editor me copy karo aur submit karo. Judge stdin padhta hai aur stdout likhta hai, bilkul `./a < in.txt` ki tarah: "Enter n:" jaisa koi prompt aur koi debug print hata do. Java ke liye judge aapka code `Main.java` naam se save karta hai, to public class ka naam `Main` hona chahiye, bina `package` line ke.
