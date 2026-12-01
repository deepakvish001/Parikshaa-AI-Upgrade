Meena didi keeps the accounts of a small handicraft export shop in Jaipur. The shop sends invoices to buyers in other countries, and they want every amount in the **international style**: a comma before every group of **3 digits, counted from the right**. So `1234567` is written `1,234,567`, and `1000` is written `1,000`.

Some amounts are **negative** (money the shop owes back). A negative amount keeps its minus sign in front, and the commas go only between the digits: `-1000` is `-1,000`, never `-,1000` or `-,1,000`. Numbers with 1 to 3 digits, and `0`, get no comma at all.

You get `t` amounts. **Print each amount with its commas.**

Write the function `withCommas(x)`. It gets one integer and returns the text with commas. The program around it reads the numbers and prints what your function returns.

The amounts go up to `10^18`, so read them as 64-bit integers (`long long` in C++, `long` in Java). Inside your function, turn the number into a string first (`to_string`, `String.valueOf`, `str`) and work with its digits.

This is not the Indian style (`12,34,567`), where the groups after the first are of 2 digits. Here every group is of 3.
