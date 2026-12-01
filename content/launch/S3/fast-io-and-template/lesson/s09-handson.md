**Task: a sum over messy lines.** Numbers are spread over many lines with random spacing, and some lines are empty. Print the sum and how many lines hold at least 1 number.

The starter reads with `cin >> x` or a refilling tokenizer, so the sum is right. But these skip newlines like spaces, so they cannot see where 1 line ends. Read line by line instead (`getline`, `readLine()`), and cut each line with `istringstream` or `StringTokenizer`. Keep fast I/O, since n can be 10^6, and keep `long long` and `long`.
