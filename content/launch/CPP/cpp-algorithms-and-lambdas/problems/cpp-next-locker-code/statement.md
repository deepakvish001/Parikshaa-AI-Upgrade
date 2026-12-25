A hostel locker shows a code of letters and digits. Its button rearranges **the same characters** into the next different code in dictionary order (digits come before letters). From the last code, the button jumps back to the first one; we call that a **wrap**.

**Write `string pressButton(string code, long long k, long long& wraps)`.** It returns the code shown after `k` presses and stores in `wraps` how many of those presses were wraps.

The program around it reads `t` lockers and prints your answers.
