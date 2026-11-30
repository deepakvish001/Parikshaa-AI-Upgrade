**"It printed the right answer on my machine, so the code is correct."** In C++, a bug with undefined behaviour can print the right answer by luck, as `h[4]` did in example 2. Run the check build before you trust a result.

**"My Java `assert` passed."** Without `-ea` it never ran.

**"`./a > in.txt` feeds the input."** `>` writes, and it has just emptied your input file. Reading is `<`.

**"I can leave debug prints in, the judge ignores them."** Anything on stdout is part of your answer. Print debug lines to stderr (`cerr`, `System.err`), or remove them.
