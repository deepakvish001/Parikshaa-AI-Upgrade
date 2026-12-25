The reservation clerk types each passenger as two lines: the seat number, and below it the full name. The old program printed empty names.

**Write the function `void readPassenger(istream& in, int& seat, string& name)`.** It reads one passenger from `in`. `name` must be the **whole second line, exactly as typed**: it may hold several words, it may start with spaces, and it may even be empty (a seat with no name yet).

`main` calls your function `n` times and prints every passenger as `seat [name] length`, where `length` is the number of characters in the name. At the end it prints how many names were empty.
