A post office machine reads one label from every parcel. A good label **begins** with a tag:

- two capital letters (the route),
- a `-`,
- exactly 4 digits (the serial),
- a `/`,
- 1 or 2 digits (the bag).

After the bag, the label either ends or continues with a space. Anything after that space is a free note. For example `KP-0042/7 fragile` is good, but `to KP-0042/7` and `KP-0042/7x` are not.

**Write the function `read_tag(label)`.** For a good label return a tuple `(route, serial, bag)`, where `route` is a string and `serial` and `bag` are integers. For any other label return `None`.

The program around your function reads the labels and prints the results.
