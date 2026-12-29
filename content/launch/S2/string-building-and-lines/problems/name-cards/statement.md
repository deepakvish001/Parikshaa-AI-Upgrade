You get `n` lines, each with a **first name, last name and city**, with one space between them. The capital and small letters are mixed up, like `aMaN verMA delhi`. **For each line, print it as `LAST, First (city)`:**

- The **last name** is written in **capital letters** only.
- Then a comma and a space.
- The **first name** has its **first letter capital** and **every other letter small**.
- Then a space and the **city in round brackets, exactly as it was typed**. Do not change its letters.

So `aMaN verMA delhi` becomes `VERMA, Aman (delhi)`.

Write the function `makeCard(line)`. It gets one whole input line and returns the card as a string. The program around it reads the lines and prints what your function returns.

Each line has exactly three words separated by single spaces, with no space at the start or the end. Every word has 1 to 25 English letters. In C++, remember that after `cin >> n` the rest of that first line is still waiting; eat it before the first `getline`.
