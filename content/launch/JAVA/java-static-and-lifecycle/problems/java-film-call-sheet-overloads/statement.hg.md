Class `CallSheet` likho, jisme `call` naam ke static methods `String` lautaayein aise ki:

- primitive `byte`, `short`, `char` ya `int` par `int:v`;
- primitive `long` par `long:v`;
- `Integer` object par `box:v`;
- koi aur akela object (`Long`, `Character`, `String`, ...) par `obj:v`;
- **koi** `int` nahi, **do ya zyada** `int`, ya kisi bhi length ki `int[]` par `group:c:s`; `c` numbers ki ginti, `s` unka sum.

`v` wo value hai jaise Java use text mein jodta hai; `int:` mein gaya `char` apna code number dikhata hai. Sum `int` mein na aaye aisa ho sakta hai.
