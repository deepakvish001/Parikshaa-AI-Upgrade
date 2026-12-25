The bus depot paints a code on each bus. To save paint, every code must lose **exactly one letter**. The painter may first decide to read the code from the other end.

**Write `static String shortest(String code)`.** Choose `code` or the code written backwards, remove exactly one of its letters, and return the result that comes first in dictionary order (`compareTo`). All results are one letter shorter than the code.

The program reads the codes and prints your answer for each.
