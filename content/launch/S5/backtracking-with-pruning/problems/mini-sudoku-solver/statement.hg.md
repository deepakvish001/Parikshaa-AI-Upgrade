`6 × 6` sudoku ke khaali cells bharo.

Grid me 6 rows aur 6 columns hain, 2 rows aur 3 columns wale 6 **boxes** me bante:

```text
box 0 | box 1      rows 0-1
box 2 | box 3      rows 2-3
box 4 | box 5      rows 4-5
```

Cells me 1 se 6 tak ka digit hai ya wo khaali (`.`) hain. Unhe aise bharo ki **har row, column aur box me 1 se 6 tak har digit theek ek baar** ho. Har puzzle ka **theek ek** solution hai.

**Har puzzle ki solved grid print karo.**

Recursive function `fillGrid(left)` likho (Python aur C me: `fill_grid`):

- `left` bache khaali cells ki ginti hai;
- grid poori ho sake to `true` lautaye aur grid solved chhode; warna `false` aur grid jaisi mili waisi.

Rows, columns aur boxes ki "used" tables rakho taaki digit `O(1)` me check ho. Har call par **sabse kam allowed digits** wala khaali cell bharo. Recursion zyada se zyada 37 gehri.
