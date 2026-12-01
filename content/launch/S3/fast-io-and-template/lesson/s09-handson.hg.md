**Task: bikhri lines par sum.** Numbers random spacing ke saath kai lines me phaile hain, aur kuch lines khaali hain. Sum chhapo, aur kitni lines me kam se kam 1 number hai.

Starter `cin >> x` ya dobara bharne wale tokenizer se padhta hai, to sum sahi hai. Par ye newlines ko spaces ki tarah chhodte hain, to dekh nahi sakte ki 1 line kahan khatam hoti hai. Iski jagah line-by-line padho (`getline`, `readLine()`), aur har line ko `istringstream` ya `StringTokenizer` se kaato. Fast I/O rakho, kyunki n 10^6 tak ho sakta hai, aur `long long` aur `long` hi rakho.
