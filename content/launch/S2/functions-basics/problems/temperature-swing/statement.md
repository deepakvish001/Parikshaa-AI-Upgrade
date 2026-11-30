Tenzin runs the weather club at her school in Shimla. Every winter day, the club collects hourly temperature readings from small hill stations around the state. In the high villages it is often below zero all day, so a reading can be **negative**.

For each station, Tenzin wants the **swing** of the day: the **highest reading minus the lowest reading**.

You get `t` stations. For each station you get `n` readings on one line. **For each station, print its swing.**

Some things to keep in mind:

- All the readings of a station can be negative, or all can be positive.
- If a station has only one reading, the highest and the lowest are the same reading, so the swing is 0.
- You do not need to keep the readings. Read them one by one.

Write it with three functions:

- `maxOfTwo(x, y)` returns the bigger of two numbers;
- `minOfTwo(x, y)` returns the smaller of two numbers;
- `solve()` handles one station: it reads `n` and the readings, keeps a running highest and lowest with `maxOfTwo` and `minOfTwo`, and prints the swing. Your `main` reads `t` and calls `solve()` `t` times.
