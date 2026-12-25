At the district athletics meet, `a` athletes each take `k` long jumps. A jump is stored in centimetres; a foul is stored as `0`. After every attempt the board shows each athlete's best jump so far.

**Write `jump_board(jumps)`.** `jumps` is an `int64` array of shape `(a, k)`: row `i` holds the attempts of athlete `i` in order. Return two `int64` arrays:

- `board`, shape `(a, k)`: `board[i, j]` is the longest of the first `j + 1` jumps of athlete `i`;
- `improved`, shape `(a,)`: how many attempts of athlete `i` made their number on the board **strictly larger**. Before the first attempt the board shows `0`.

Do not change `jumps`. The program reads many meets, calls your function and prints both arrays.
