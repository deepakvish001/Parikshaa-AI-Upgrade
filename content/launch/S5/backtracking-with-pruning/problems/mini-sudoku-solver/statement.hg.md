Class 6 ka maths club school fest ke liye ek puzzle wall banata hai: `6 × 6` size ke chhote sudoku. Har puzzle me 6 rows aur 6 columns hain, aur wo 2 rows by 3 columns ke 6 **boxes** me kata hai:

```text
box 0 | box 1      rows 0-1
box 2 | box 3      rows 2-3
box 4 | box 5      rows 4-5
```

Kuch cells me 1 se 6 tak ka digit hai aur baaki khaali (`.`) hain. Har khaali cell ko 1 se 6 tak ke ek digit se bharo, aise ki **har row, har column aur har box me 1 se 6 tak ka har digit theek ek baar ho**. Input ki har puzzle ka **theek ek** hal hai. **Har puzzle ke liye bhari hui grid print karo.**

Ek recursive function `fillGrid(left)` likho (Python aur C me: `fill_grid`):

- `left` bharne ke liye bache khaali cells ki ginti hai;
- ye unhe bharta hai aur agar grid poori kar sake to `true` lautata hai, grid ko hal kiya hua chhod kar; warna `false` lautata hai aur grid ko waisa hi chhodta hai jaisi use mili thi.

Rows, columns aur boxes ke liye teen "used" tables rakho, taaki digit `O(1)` me check ho sake. Har call par wo khaali cell bharo jisme **sabse kam allowed digits** hon. Recursion zyada se zyada 37 calls gehri hai.
