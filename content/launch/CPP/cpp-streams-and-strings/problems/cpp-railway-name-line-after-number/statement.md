Write `void readPassenger(istream& in, int& seat, string& name)`, which reads one passenger typed as two lines: the seat number, and below it the full name.

`name` must be the **whole second line, exactly as typed**: it may hold several words, start with spaces, or be empty (a seat with no name yet).

`main` calls your function `n` times and prints every passenger as `seat [name] length`, where `length` is the number of characters in the name. At the end it prints how many names were empty.
