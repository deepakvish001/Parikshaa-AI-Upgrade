Class `Counter` likho, jo patients ko **sabse zyada danger pehle**, aur barabar mein **pehle aaye** ko bulaye.

- `void arrive(String name, int danger)`: patient wait shuru karta hai.
- `String serve()`: agla patient wait se nikalta hai; naam lautaao, koi na ho to `null`.
- `String undo()`: **abhi tak wapas na li gayi aakhri call** wapas lo. Wo patient **purani jagah** par phir wait karta hai, jaise pehli arrival time par aaya ho. Naam lautaao, ya call na ho to `null`.

Program `null` ke liye `none` print karta hai.
