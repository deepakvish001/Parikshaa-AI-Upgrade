In a school in **Shimla**, Kavya reads the thermometer in the school ground every morning and writes the temperature in her diary. In winter the temperature can go **below zero**, so some numbers are negative.

Her science teacher asks: "On how many days was it **warmer than the day before**?"

**Count the days whose temperature is strictly higher than the temperature of the day just before them.**

Day 1 has no day before it, so day 1 is **never** counted. A day with **the same** temperature as the day before is **not** warmer, so it is not counted either. If no day rises, the answer is `0`.

Write the function `countRisingDays(a)`. It gets the array `a` of temperatures, from day 1 to day `n`, and returns the count. The program around it reads the input and prints the number your function returns.
