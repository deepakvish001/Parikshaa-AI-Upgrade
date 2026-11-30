**Task: lambe words pehle.** n words padho (1 ≤ n ≤ 2 · 10^5, har ek 1 se 20 small letters). Unhe aise sort karke print karo ki lamba word pehle aaye, aur same length wale words dictionary order me hon. Jo word 2 baar aaye wo 2 baar print hota hai.

pen, notebook, ink, eraser, map, ruler ke liye output hai notebook, eraser, ruler, ink, map, pen.

2 keys ulti dishaon me jaati hain: length neeche, word upar. C++ me 2 kadam wala 1 lambda likho. Java me chain lo, `Comparator.comparingInt(String::length).reversed().thenComparing(...)`, ya lengths par `Integer.compare` wala 1 lambda. Starter words padhta hai aur unhe input ke kram me print karta hai; sirf sort gayab hai.

Jaal: chain ke aakhir me `.reversed()` mat lagao, warna dictionary order bhi ulta ho jaayega. C++ me sizes ko `>` se aur words ko `<` se tulo, kabhi `>=` ya `<=` nahi. 1 `StringBuilder` (Java) ya 1 string (C++) se print karo, kyunki n 2 · 10^5 ho sakta hai.
