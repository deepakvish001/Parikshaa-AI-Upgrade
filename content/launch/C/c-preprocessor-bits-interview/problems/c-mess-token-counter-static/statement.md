**Write the function `int serve(int plates)`.** It gives a token number to a student who takes food. Tokens start at `101` and go up by one, and **never start again**, not even on a new day.

- If `plates` is `1` or more, add it to the global variable `today_plates` and return the next token number.
- If `plates` is `0` or less, change nothing, give no token and return `-1`. The next valid student gets the number that was not used.

The program around it is written for you. It defines `today_plates`, and when the mess closes for the day it prints it and sets it back to `0`. The tokens are your function's own business: the program keeps no count of them.
